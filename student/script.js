function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let branch = document.getElementById("branch").value;

    if(name == "" || roll == "" || branch == "") {
        alert("Please fill all details!");
        return;
    }

    let tbody = document.getElementById("tbody");
    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${roll}</td>
        <td>${branch}</td>
        <td><button class="btn-delete" onclick="deleteRow(this)"><i class="fas fa-trash"></i></button></td>
    `;

    tbody.appendChild(row);

    // Clear inputs after adding
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("branch").value = "";
}

function deleteRow(btn) {
    let row = btn.parentNode.parentNode;
    row.remove();
}