const inputKeterangan = document.getElementById('input-keterangan');
const inputTanggal = document.getElementById('tanggal');
const inputPrice = document.getElementById('input-price');

const tbody = document.getElementById('keuangan-body');
const addButton = document.getElementById('addButton');

inputPrice.addEventListener('input', function(event){   
    let value = event.target.value;
    value = value.replace(/\D/g, '');
    value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    event.target.value = value;
});

inputTanggal.addEventListener('input', function(event){
    let value = event.target.value;
    value = value.replace(/\D/g, '');
    
    if(value > 12){
        value = value.substring(0, 2);
    }
    event.target.value = value;
});

document.getElementById('input-keterangan').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addRow();
    }
});

document.getElementById('input-price').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addRow();
    }
});

document.getElementById('tanggal').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addRow();
    }
});

let rowNumber = 1;

function addRow(){
    const keterangan = inputKeterangan.value;
    const jumlahCicilan = parseFloat(inputPrice.value.replace(/,/g, ''));
    const jatuhTempo = parseInt(inputTanggal.value, 10);
    const subTotal = jumlahCicilan * (jatuhTempo === 0 ? 1 : jatuhTempo);

    if (keterangan.trim() !== "" && !isNaN(jumlahCicilan) && !isNaN(jatuhTempo)) {
        const newRow = document.createElement('tr');
        
        const tdNumber = document.createElement("td");
        tdNumber.textContent = rowNumber++;
        newRow.appendChild(tdNumber);

        const tdKeterangan = document.createElement("td");
        tdKeterangan.textContent = keterangan;
        newRow.appendChild(tdKeterangan);

        const tdCicilan = document.createElement("td");
        tdCicilan.textContent = jumlahCicilan.toLocaleString();
        newRow.appendChild(tdCicilan);

        const tdBulan = document.createElement("td");
        tdBulan.textContent = jatuhTempo;
        newRow.appendChild(tdBulan);

        const tdSubTotal = document.createElement("td");
        tdSubTotal.textContent = subTotal.toLocaleString();
        newRow.appendChild(tdSubTotal);

        const tdAction = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add('delete-btn');
        deleteButton.onclick = function(event) {
            deleteRow(event);
        };
        tdAction.classList.add("action-col", "hidden-tbl");
        tdAction.appendChild(deleteButton);
        newRow.appendChild(tdAction);

        tbody.appendChild(newRow);
        
        inputKeterangan.value = "";
        inputPrice.value = "";
        inputTanggal.value = "";
    } else {
        alert("Isi kolom dengan lengkap MAK!");
    }
    hitungSubTotalAll();
    hitungSubTotalThisMonth();
}

// Function Subtotal
function hitungSubTotalAll() {
    const rows = document.querySelectorAll("#keuangan-body tr");
    let totalAll = 0;

    rows.forEach(row => {
        const totalCell = row.cells[4]; // kolom "Total"
        if (totalCell) {
            const nilai = parseLocaleNumber(totalCell.textContent);
            totalAll += nilai;
        }
    });

    document.getElementById("subtotal-all").textContent = totalAll.toLocaleString('id-ID');
}

function hitungSubTotalAllNextMonth() {
    const rows = document.querySelectorAll("#keuangan-body-next tr");
    let totalAll = 0;

    rows.forEach(row => {
        const totalCell = row.cells[4]; // kolom "Total"
        if (totalCell) {
            const nilai = parseLocaleNumber(totalCell.textContent);
            totalAll += nilai;
        }
    });

    document.getElementById("subtotal-all-next-month").textContent = totalAll.toLocaleString('id-ID');
}

// Function Subtotal yang harus dibayarkan bulan ini
function hitungSubTotalThisMonth() {
    const rows = document.querySelectorAll("#keuangan-body tr");
    let totalAll = 0;

    rows.forEach(row => {
        const totalCell = row.cells[2];
        if (totalCell) {
            const nilai = parseLocaleNumber(totalCell.textContent);
            totalAll += nilai;
        }
    });

    document.getElementById("subtotal-payment-month").textContent = totalAll.toLocaleString('id-ID');
}

function hitungSubTotalNextMonth() {
    const rows = document.querySelectorAll("#keuangan-body-next tr");
    let totalAll = 0;

    rows.forEach(row => {
        const totalCell = row.cells[2];
        if (totalCell) {
            const nilai = parseLocaleNumber(totalCell.textContent);
            totalAll += nilai;
        }
    });

    document.getElementById("subtotal-payment-next-month").textContent = totalAll.toLocaleString('id-ID');
}

// Delete Row -------------------------------------------- Button
function deleteRow(event) {
    const row = event.target.closest('tr');
    row.remove();

    updateRowNumbers();
}

function updateRowNumbers() {
    const tbody = document.getElementById('keuangan-body');
    const rows = tbody.querySelectorAll('tr');
    rows.forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });

    rowNumber = rows.length + 1;
    hitungSubTotalAll();
    hitungSubTotalThisMonth();
    hitungSubTotalAllNextMonth()
    hitungSubTotalNextMonth();
}

const editBtn = document.getElementById("editButton");
editBtn.addEventListener("click", function(){
    if(editBtn.innerHTML === "Edit Table"){
        editBtn.innerHTML = "Hide Edit Table";
    }else{
        editBtn.innerHTML = "Edit Table";
    }
   
    const actionCells = document.querySelectorAll("td.action-col, th.action-col");
    
    actionCells.forEach(cell => {
        cell.classList.toggle("hidden-tbl");
    });
});

addButton.addEventListener("click", addRow);

const kalkulasiBtn = document.getElementById("kalkulasiButton");

kalkulasiBtn.addEventListener("click", function () {
    const rows = [...tbody.querySelectorAll("tr")]; 
    const tbodyNext = document.getElementById("keuangan-body-next");

    // Kosongkan tabel next biar tidak dobel
    tbodyNext.innerHTML = "";

    rows.forEach((row, index) => {
    let keterangan = row.cells[1].textContent;
    let cicilan = parseLocaleNumber(row.cells[2].textContent);
    let bulan = parseInt(row.cells[3].textContent, 10);

    let newBulan = bulan - 1;

    if (newBulan >= 0) {
        const newRow = document.createElement("tr");

        const tdNo = document.createElement("td");
        tdNo.textContent = tbodyNext.rows.length + 1;
        newRow.appendChild(tdNo);

        const tdKeterangan = document.createElement("td");
        tdKeterangan.textContent = keterangan;
        newRow.appendChild(tdKeterangan);

        const tdCicilan = document.createElement("td");
        tdCicilan.textContent = cicilan.toLocaleString();
        newRow.appendChild(tdCicilan);

        const tdBulan = document.createElement("td");
        tdBulan.textContent = newBulan;
        newRow.appendChild(tdBulan);

        const tdTotal = document.createElement("td");
        tdTotal.textContent = ((newBulan === 0 ? 1 : newBulan) * cicilan).toLocaleString();
        newRow.appendChild(tdTotal);

        const tdAction = document.createElement("td");
        tdAction.classList.add("action-col", "hidden-tbl");
        newRow.appendChild(tdAction);

        tbodyNext.appendChild(newRow);
    }
});
    hitungSubTotalAll();
    hitungSubTotalThisMonth();
    hitungSubTotalAllNextMonth()
    hitungSubTotalNextMonth();
});

function parseLocaleNumber(str) {
  if (typeof str !== 'string') str = String(str || '');
  let s = str.trim();
  if (!s) return 0;

  s = s.replace(/\s+/g, '');

  const hasDot = s.indexOf('.') !== -1;
  const hasComma = s.indexOf(',') !== -1;

  if (hasDot && hasComma) {
    // keduanya ada
    if (s.lastIndexOf('.') > s.lastIndexOf(',')) {
      // format: 1,234.56
      s = s.replace(/,/g, '');
    } else {
      // format: 1.234,56
      s = s.replace(/\./g, '').replace(/,/g, '.');
    }
  } else if (hasComma) {
    const parts = s.split(',');
    if (parts.length > 2) {
      s = parts.join('');
    } else {
      if (parts[1].length === 3) s = parts.join('');
      else s = parts.join('.');
    }
  } else if (hasDot) {
    const parts = s.split('.');
    if (parts.length > 2) {
      s = parts.join('');
    } else {
      if (parts[1] && parts[1].length === 3) s = parts.join('');
    }
  }

  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}