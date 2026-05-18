let users = [];
let editIndex = -1;


function saveData() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let dob =  document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let location = document.getElementById("location").value;

    if (!name || !phone || !email || !dob||  !gender|| !location) {
        alert("Please fill all fields");
        return;
    }

    let userDetails = {
        name,
        phone,
        email,
        dob,
        gender,
        location
        
    };

    if (editIndex === -1) {
        users.push(userDetails);
    } else {
        users[editIndex] = userDetails;
        editIndex = -1;
    }

    clearFields();
    renderTable();
}

function renderTable() {
    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    users.forEach((user, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.phone}</td>
                <td>${user.email}</td>
                <td>${user.dob}</td>
                <td>${user.gender}</td>
                <td>${user.location}</td>
                

                <td>
                    <button class="btn btn-warning btn-sm" onclick="editData(${index})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function editData(index) {
    let user = users[index];

    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("dob").value = user.dob;
    document.getElementById("phone").value = user.phone;
    document.getElementById("location").value = user.location;
    document.getElementById("gender").value  =   user.gender;
    editIndex = index;
}

function deleteData(index) {
    users.splice(index, 1);
    renderTable();
}

function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
    document.getElementById("dob").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("location").value = "";
}