
/* Admin Leave Management */

document.addEventListener("DOMContentLoaded", function () {

    let table = document.getElementById("leaveTable");
    let requests = JSON.parse(localStorage.getItem("leaveRequests")) || [];

    /* Display Requests */

    function display(data = requests) {

        table.innerHTML = "";

        if (!data.length) {
            table.innerHTML = '<tr><td colspan="7">No leave requests available.</td></tr>';
            return;
        }

        data.forEach(r => {

            let row = table.insertRow();

            let name = r.employeeName ||
                [r.firstName, r.lastName].filter(Boolean).join(" ") || "--";

            [r.employeeId, name, r.leaveType, r.fromDate, r.toDate, r.reason]
            .forEach(v => row.insertCell().textContent = v || "--");

            let action = row.insertCell();

            if (r.status === "Pending") {

                ["Approved", "Rejected"].forEach(status => {

                    let btn = document.createElement("button");
                    btn.textContent = status === "Approved" ? "Approve" : "Reject";
                    btn.className = "action-button " +
                        (status === "Approved" ? "approve-button" : "reject-button");

                    btn.onclick = function () {
                        r.status = status;
                        localStorage.setItem("leaveRequests", JSON.stringify(requests));
                        display();
                    };

                    action.appendChild(btn);
                });

            } else {

                action.textContent = r.status;
                action.style.color = r.status === "Approved" ? "#15803d" : "#dc2626";
                action.style.fontWeight = "bold";
            }
        });
    }

    /* Search */

    document.getElementById("searchButton").onclick = function () {

        let value = document.getElementById("searchEmployee").value.trim().toLowerCase();

        if (!value) return alert("Enter Employee ID or Name.");

        display(requests.filter(r =>
            String(r.employeeId).toLowerCase().includes(value) ||
            (r.employeeName || "").toLowerCase().includes(value)
        ));
    };

    document.getElementById("resetSearch").onclick = function () {
        document.getElementById("searchEmployee").value = "";
        display();
    };

    /* Generate Report */

    document.getElementById("reportForm").onsubmit = function (e) {

        e.preventDefault();

        let id = document.getElementById("reportEmployeeId").value.trim().toLowerCase();
        let from = document.getElementById("reportFromDate").value;
        let to = document.getElementById("reportToDate").value;

        if (from && to && from > to) return alert("Invalid date range.");

        let report = requests.filter(r =>
            (!id || String(r.employeeId).toLowerCase() === id) &&
            (!from || r.toDate >= from) &&
            (!to || r.fromDate <= to)
        );

        let result = document.getElementById("reportTable");
        result.innerHTML = "";
        document.getElementById("reportResult").style.display = "block";

        if (!report.length) {
            result.innerHTML = '<tr><td colspan="6">No records found.</td></tr>';
            return alert("No leave records found.");
        }

        report.forEach(r => {

            let row = result.insertRow();
            let name = r.employeeName ||
                [r.firstName, r.lastName].filter(Boolean).join(" ") || "--";

            [r.employeeId, name, r.leaveType, r.fromDate, r.toDate, r.status]
            .forEach(v => row.insertCell().textContent = v || "--");
        });

        alert("Report generated successfully.");
    };

    /* Print Report */

    document.getElementById("printReport").onclick = () => window.print();

    /* Update from Other Tab */

    window.addEventListener("storage", function (e) {
        if (e.key === "leaveRequests") {
            requests = JSON.parse(e.newValue) || [];
            display();
        }
    });

    display();

});
