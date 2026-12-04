
/* Employee Attendance */

document.addEventListener("DOMContentLoaded", function () {

    let month = document.getElementById("month");
    let tbody = document.getElementById("attendanceTableBody");

    let employee = JSON.parse(localStorage.getItem("employeeData")) || {};
    let records = JSON.parse(localStorage.getItem("attendance")) || [];

    function showRecords() {

        tbody.innerHTML = "";

        let filtered = records.filter(r =>
            r.employeeId === employee.employeeId &&
            (!month.value || r.date.startsWith(month.value))
        );

        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4">No attendance records available.</td>
                </tr>`;
            return;
        }

        filtered.forEach(r => {

            let row = tbody.insertRow();

            [r.date, r.status, r.inTime || "--", r.outTime || "--"]
            .forEach((value, index) => {

                let cell = row.insertCell();
                cell.textContent = value;

                if (index === 1) {
                    cell.className = "status-" + r.status.toLowerCase();
                }

            });

        });

    }

    month.addEventListener("change", showRecords);

    showRecords();

});
