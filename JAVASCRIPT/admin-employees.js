
/* Admin Employee Management */

let employees = JSON.parse(localStorage.getItem("employees")) || [];

const form = document.getElementById("employeeForm");
const id = document.getElementById("employeeId");
const name = document.getElementById("employeeName");
const gender = document.getElementById("gender");
const dept = document.getElementById("department");
const designation = document.getElementById("designation");
const mobile = document.getElementById("mobile");
const table = document.getElementById("employeeTable");

/* Save Records */

function save() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

/* Show Employee IDs */

function loadIds() {
    id.innerHTML = '<option value="">Select Employee ID</option>';

    employees.forEach(emp => {
        id.innerHTML += `<option value="${emp.employeeId}">${emp.employeeId}</option>`;
    });
}

/* Display Records */

function display(data = employees) {
    table.innerHTML = "";

    data.forEach(emp => {
        let row = table.insertRow();

        [
            emp.employeeId,
            emp.employeeName || emp.firstName,
            emp.gender,
            emp.department,
            emp.designation,
            emp.mobile
        ].forEach(value => row.insertCell().textContent = value || "");

        row.insertCell().innerHTML = `
            <button class="edit-button">Edit</button>
            <button class="delete-button">Delete</button>`;

        row.querySelector(".edit-button").onclick = () => {
            id.value = emp.employeeId;
            name.value = emp.employeeName || emp.firstName || "";
            gender.value = emp.gender || "";
            dept.value = emp.department || "";
            designation.value = emp.designation || "";
            mobile.value = emp.mobile || "";
        };

        row.querySelector(".delete-button").onclick = () => {
            if (confirm("Delete this employee?")) {
                employees = employees.filter(e => e.employeeId !== emp.employeeId);
                save();
                loadIds();
                display();
            }
        };
    });

    if (data.length === 0) {
        table.innerHTML = '<tr><td colspan="7">No Records Found</td></tr>';
    }
}

/* Select Employee */

id.onchange = () => {
    let emp = employees.find(e => e.employeeId === id.value);

    if (emp) {
        name.value = emp.employeeName || emp.firstName || "";
        gender.value = emp.gender || "";
        dept.value = emp.department || "";
        designation.value = emp.designation || "";
        mobile.value = emp.mobile || "";
    }
};

/* Add or Update Employee */

form.onsubmit = event => {
    event.preventDefault();

    let emp = employees.find(e => e.employeeId === id.value);

    if (!emp) {
        alert("Please select Employee ID");
        return;
    }

    if (!/^[0-9]{10}$/.test(mobile.value.trim())) {
        alert("Enter valid 10 digit mobile number");
        return;
    }

    emp.employeeName = name.value.trim();
    emp.firstName = name.value.trim().split(" ")[0];
    emp.gender = gender.value;
    emp.department = dept.value;
    emp.designation = designation.value.trim();
    emp.mobile = mobile.value.trim();

    save();
    alert("Employee Updated Successfully!");
    form.reset();
    loadIds();
    display();
};

/* Search Employee */

document.getElementById("searchButton").onclick = () => {
    let value = document.getElementById("searchEmployee").value.toLowerCase();

    display(employees.filter(e =>
        e.employeeId.toLowerCase().includes(value) ||
        (e.employeeName || e.firstName || "").toLowerCase().includes(value)
    ));
};

/* Reset Search */

document.getElementById("searchEmployee").oninput = event => {
    if (event.target.value === "") display();
};

/* Load Records */

loadIds();
display();
