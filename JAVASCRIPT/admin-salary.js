
document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("salaryForm");
    let table = document.getElementById("salaryTable");

    let id = document.getElementById("employeeId");
    let month = document.getElementById("salaryMonth");
    let basic = document.getElementById("basicSalary");
    let net = document.getElementById("netSalary");

    let salaries = JSON.parse(localStorage.getItem("salaryRecords")) || [];

    /* Save Salary Data */

    function save() {
        localStorage.setItem("salaryRecords", JSON.stringify(salaries));
    }

    /* Display Salary */

    function display(data = salaries) {

        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML = "<tr><td colspan='5'>No Records Found</td></tr>";
            return;
        }

        data.forEach(function (s) {

            let row = table.insertRow();

            row.innerHTML = `
                <td>${s.employeeId}</td>
                <td>${s.salaryMonth}</td>
                <td>₹${s.basicSalary}</td>
                <td>₹${s.netSalary}</td>
                <td>
                    <button class="edit-button">Edit</button>
                    <button class="delete-button">Delete</button>
                </td>
            `;

            row.querySelector(".edit-button").onclick = function () {
                id.value = s.employeeId;
                month.value = s.salaryMonth;
                basic.value = s.basicSalary;
                net.value = s.netSalary;
            };

            row.querySelector(".delete-button").onclick = function () {
                if (confirm("Delete this salary?")) {
                    salaries = salaries.filter(x =>
                        x.employeeId !== s.employeeId || x.salaryMonth !== s.salaryMonth
                    );
                    save();
                    display();
                }
            };
        });
    }

    /* Add Salary */

    form.onsubmit = function (e) {
        e.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        let exists = salaries.some(s =>
            s.employeeId.toLowerCase() === id.value.trim().toLowerCase() &&
            s.salaryMonth === month.value
        );

        if (exists) {
            alert("Salary already exists.");
            return;
        }

        salaries.push({
            employeeId: id.value.trim(),
            salaryMonth: month.value,
            basicSalary: basic.value,
            netSalary: net.value
        });

        save();
        display();
        form.reset();
        alert("Salary saved successfully.");
    };

    /* Update Salary */

    document.getElementById("updateSalary").onclick = function () {

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        let s = salaries.find(s =>
            s.employeeId.toLowerCase() === id.value.trim().toLowerCase() &&
            s.salaryMonth === month.value
        );

        if (!s) {
            alert("Salary not found.");
            return;
        }

        s.basicSalary = basic.value;
        s.netSalary = net.value;

        save();
        display();
        form.reset();
        alert("Salary updated successfully.");
    };

    /* Search Salary */

    document.getElementById("searchButton").onclick = function () {
        let search = document.getElementById("searchEmployee").value.trim();

        display(salaries.filter(s =>
            s.employeeId.toLowerCase() === search.toLowerCase()
        ));
    };

    /* Generate Salary Report */

    document.getElementById("reportForm").onsubmit = function (e) {
        e.preventDefault();

        let empId = document.getElementById("reportEmployeeId").value.trim();
        let empMonth = document.getElementById("reportMonth").value;

        let s = salaries.find(s =>
            s.employeeId.toLowerCase() === empId.toLowerCase() &&
            s.salaryMonth === empMonth
        );

        if (!s) {
            alert("Salary not found.");
            return;
        }

        let report = window.open("", "_blank");

        if (!report) {
            alert("Allow pop-ups.");
            return;
        }

        report.document.write(`
            <h2>EMS - Salary Report</h2>
            <p>Employee ID: ${s.employeeId}</p>
            <p>Salary Month: ${s.salaryMonth}</p>
            <p>Basic Salary: ₹${s.basicSalary}</p>
            <p>Net Salary: ₹${s.netSalary}</p>
            <script>window.onload = function(){ window.print(); }<\/script>
        `);

        report.document.close();
    };

    display();

});
