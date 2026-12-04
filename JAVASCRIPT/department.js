
document.addEventListener("DOMContentLoaded", function () {

    let employee = JSON.parse(localStorage.getItem("employeeData")) || {};
    let departments = JSON.parse(localStorage.getItem("departments")) || [];

    let employeeDepartment = employee.department || employee.departmentName || "";

    let name = document.getElementById("employeeDepartment");
    let head = document.getElementById("departmentHead");
    let description = document.getElementById("departmentDescription");
    let table = document.getElementById("departmentList");

    /* Show employee's department information */

    let myDepartment = departments.find(function (d) {
        return d.name === employeeDepartment;
    });

    if (myDepartment) {
        name.textContent = myDepartment.name;
        head.textContent = myDepartment.head;
        description.textContent = myDepartment.description;
    } else {
        name.textContent = employeeDepartment || "--";
        head.textContent = "--";
        description.textContent = "--";
    }

    /* Display all departments */

    table.innerHTML = "";

    if (departments.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="3">No department records available.</td>
            </tr>
        `;
    } else {

        departments.forEach(function (d) {

            let row = document.createElement("tr");

            [d.name, d.head, d.description].forEach(function (value) {
                let cell = document.createElement("td");
                cell.textContent = value || "--";
                row.appendChild(cell);
            });

            table.appendChild(row);

        });

    }

});
