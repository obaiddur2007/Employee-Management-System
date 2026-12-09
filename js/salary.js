
document.addEventListener("DOMContentLoaded", function () {

    let employee = JSON.parse(localStorage.getItem("employeeData")) || {};
    let salaries = JSON.parse(localStorage.getItem("salaryRecords")) || [];

    let id = employee.employeeId || employee.id || employee.ID;
    let table = document.getElementById("salaryHistory");
    let month = document.getElementById("salaryMonth");

    document.getElementById("sidebarName").textContent =
        employee.name || employee.employeeName || "Employee";

    function display() {

        let records = salaries.filter(s =>
            String(s.employeeId) === String(id) &&
            (!month.value || s.salaryMonth === month.value)
        );

        table.innerHTML = "";

        if (!id || records.length === 0) {
            table.innerHTML = `<tr><td colspan="3">No salary records available.</td></tr>`;
            document.getElementById("monthSummary").textContent = "--";
            document.getElementById("basicSummary").textContent = "--";
            document.getElementById("netSummary").textContent = "--";
            return;
        }

        records.forEach(s => {
            table.innerHTML += `<tr>
                <td>${s.salaryMonth}</td>
                <td>₹${s.basicSalary}</td>
                <td>₹${s.netSalary}</td>
            </tr>`;
        });

        let latest = records[records.length - 1];

        document.getElementById("monthSummary").textContent = latest.salaryMonth;
        document.getElementById("basicSummary").textContent = "₹" + latest.basicSalary;
        document.getElementById("netSummary").textContent = "₹" + latest.netSalary;
    }

    month.addEventListener("change", display);

    document.getElementById("resetButton").addEventListener("click", function () {
        month.value = "";
        display();
    });

    display();

});
