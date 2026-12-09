
/* Employee Leave Management */

let employee = JSON.parse(localStorage.getItem("employeeData")) || {};
let requests = [];

const form = document.getElementById("leaveForm");
const table = document.getElementById("leaveTable");

/* Display Leave */

function display() {

    requests = JSON.parse(localStorage.getItem("leaveRequests")) || [];

    let leaves = requests.filter(r =>
        String(r.employeeId) === String(employee.employeeId)
    );

    table.innerHTML = "";

    let used = 0;

    leaves.forEach(r => {

        if (r.status === "Approved") {
            used += Math.floor(
                (new Date(r.toDate + "T00:00:00") -
                new Date(r.fromDate + "T00:00:00")) / 86400000
            ) + 1;
        }

        let row = table.insertRow();

        [r.leaveType, r.fromDate, r.toDate, r.reason, r.status].forEach((v, i) => {
            let cell = row.insertCell();
            cell.textContent = v;
            if (i === 4) cell.className = "status-" + r.status.toLowerCase();
        });

        let action = row.insertCell();

        if (r.status === "Pending") {
            let btn = document.createElement("button");
            btn.textContent = "Delete";
            btn.className = "delete-button";

            btn.onclick = function() {
                if (confirm("Delete leave request?")) {
                    requests = requests.filter(item => item.id !== r.id);
                    localStorage.setItem("leaveRequests", JSON.stringify(requests));
                    display();
                }
            };

            action.appendChild(btn);
        } else {
            action.textContent = "--";
        }

    });

    if (!leaves.length) {
        table.innerHTML = '<tr><td colspan="6">No leave records available.</td></tr>';
    }

    document.getElementById("totalLeave").textContent = 25;
    document.getElementById("usedLeave").textContent = used;
    document.getElementById("remainingLeave").textContent = 25 - used;
}

/* Apply Leave */

form.onsubmit = function(e) {

    e.preventDefault();

    let from = document.getElementById("fromDate").value;
    let to = document.getElementById("toDate").value;

    if (!employee.employeeId) return alert("Please login again.");
    if (from > to) return alert("Invalid date range.");

    requests = JSON.parse(localStorage.getItem("leaveRequests")) || [];

    requests.push({
        id: Date.now().toString(),
        employeeId: employee.employeeId,
        employeeName: employee.employeeName ||
            [employee.firstName, employee.lastName].filter(Boolean).join(" "),
        leaveType: document.getElementById("leaveType").value,
        fromDate: from,
        toDate: to,
        reason: document.getElementById("reason").value,
        status: "Pending"
    });

    localStorage.setItem("leaveRequests", JSON.stringify(requests));

    alert("Leave request sent to Admin!");
    form.reset();
    display();
};

/* Update Admin Decision */

window.addEventListener("storage", function(e) {
    if (e.key === "leaveRequests") display();
});

display();
