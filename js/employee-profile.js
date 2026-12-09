
/* Employee Profile JavaScript */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("profileForm");
    const cancel = document.querySelector(".cancel-button");

    const fields = [
        "employeeId", "firstName", "gender", "dob", "mobile",
        "email", "country", "state", "district", "pinCode",
        "department", "designation", "joiningDate"
    ];

    let employee = JSON.parse(localStorage.getItem("employeeData")) || {};

    fields.forEach(id => {
        document.getElementById(id).value = employee[id] || "";
    });

    const original = fields.map(id => document.getElementById(id).value);

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const mobile = document.getElementById("mobile").value;
        const pin = document.getElementById("pinCode").value;

        if (!/^[0-9]{10}$/.test(mobile) ||
            !/^[0-9]{6}$/.test(pin)) {
            alert("Enter valid Mobile Number and PIN Code.");
            return;
        }

        fields.forEach(id => {
            employee[id] = document.getElementById(id).value.trim();
        });

        localStorage.setItem("employeeData", JSON.stringify(employee));

        let employees = JSON.parse(localStorage.getItem("employees")) || [];

        employees = employees.map(emp =>
            emp.employeeId === employee.employeeId ? {...emp, ...employee} : emp
        );

        localStorage.setItem("employees", JSON.stringify(employees));

        alert("Profile updated successfully.");

    });

    cancel.addEventListener("click", function () {
        fields.forEach((id, i) => {
            document.getElementById(id).value = original[i];
        });
        alert("Changes cancelled.");
    });

});
