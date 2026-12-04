
/* Admin Attendance Management */

let employees = JSON.parse(localStorage.getItem("employees")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

const id = document.getElementById("employeeId");
const reportId = document.getElementById("reportEmployeeId");
const form = document.getElementById("attendanceForm");
const table = document.getElementById("attendanceTable");

/* Load Employee IDs */

employees.forEach(emp => {
    let option = new Option(emp.employeeId, emp.employeeId);
    id.add(option);
    reportId.add(option.cloneNode(true));
});

/* Get Employee Name */

function getName(emp) {
    return emp.employeeName || [emp.firstName, emp.lastName].filter(Boolean).join(" ");
}

/* Display Records */

function display(data = attendance) {
    table.innerHTML = "";

    if (!data.length) {
        table.innerHTML = '<tr><td colspan="6">No attendance records available.</td></tr>';
        return;
    }

    data.forEach(a => {
        let row = table.insertRow();

        [a.employeeId, a.employeeName, a.date, a.status, a.inTime || "-", a.outTime || "-"]
        .forEach(value => row.insertCell().textContent = value);
    });
}

/* Save Attendance */

form.onsubmit = function(e) {
    e.preventDefault();

    let emp = employees.find(e => e.employeeId === id.value);
    if (!emp) return alert("Select a valid Employee ID.");

    let record = {
        employeeId: emp.employeeId,
        employeeName: getName(emp),
        date: document.getElementById("attendanceDate").value,
        status: document.getElementById("status").value,
        inTime: document.getElementById("inTime").value,
        outTime: document.getElementById("outTime").value
    };

    let index = attendance.findIndex(a =>
        a.employeeId === record.employeeId && a.date === record.date
    );

    if (index >= 0) attendance[index] = record;
    else attendance.push(record);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    alert("Attendance saved successfully!");
    form.reset();
    display();
};

/* Search Attendance */

document.getElementById("searchButton").onclick = () => {
    let value = document.getElementById("searchEmployee").value.toLowerCase();

    display(attendance.filter(a =>
        a.employeeId.toLowerCase().includes(value) ||
        a.employeeName.toLowerCase().includes(value)
    ));
};

document.getElementById("searchEmployee").oninput = e => {
    if (!e.target.value.trim()) display();
};

/* Generate Report */

document.getElementById("reportForm").onsubmit = function(e) {
    e.preventDefault();

    let from = document.getElementById("reportFromDate").value;
    let to = document.getElementById("reportToDate").value;

    if (from > to) return alert("Invalid date range.");

    let records = attendance.filter(a =>
        a.employeeId === reportId.value && a.date >= from && a.date <= to
    );

    let result = document.getElementById("reportResult");
    result.innerHTML = records.length ? "<h3>Employee Attendance Report</h3>" : "No attendance records found.";

    if (records.length) {
        let reportTable = document.createElement("table");
        let header = reportTable.insertRow();

        ["Employee ID", "Employee Name", "Date", "Status", "In Time", "Out Time"]
        .forEach(value => {
            let th = document.createElement("th");
            th.textContent = value;
            header.appendChild(th);
        });

        records.forEach(a => {
            let row = reportTable.insertRow();
            [a.employeeId, a.employeeName, a.date, a.status, a.inTime || "-", a.outTime || "-"]
            .forEach(value => row.insertCell().textContent = value);
        });

        result.appendChild(reportTable);
    }

    document.getElementById("printReport").style.display = "inline-block";
};

/* Print Report */

document.getElementById("printReport").onclick = () => window.print();

display();
