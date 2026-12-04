
/* Login Page JavaScript */

document.addEventListener("DOMContentLoaded", function () {

    const password = document.getElementById("password");
    const showPassword = document.getElementById("showPassword");
    const loginForm = document.getElementById("loginForm");

    showPassword.addEventListener("click", function () {
        password.type = password.type === "password" ? "text" : "password";
        showPassword.textContent = password.type === "password" ? "Show" : "Hide";
    });

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const userType = document.getElementById("userType").value;
        const username = document.getElementById("username").value.trim();
        const pass = password.value;

        if (!userType || !username || !pass) {
            alert("Please fill all fields.");
            return;
        }

        /* Admin Login */

        if (userType === "admin") {

            if (username === "admin" && pass === "admin123") {
                window.location.href = "admin-dashboard.html";
            } else {
                alert("Invalid Admin Username or Password.");
            }

        }

        /* Employee Login */

        else if (userType === "employee") {

            const employees = JSON.parse(localStorage.getItem("employees")) || [];

            const employee = employees.find(emp =>
                emp.username === username && emp.password === pass
            );

            if (employee) {

                localStorage.setItem("employeeData", JSON.stringify(employee));

                window.location.href = "employee-dashboard.html";

            } else {
                alert("Invalid Employee Username or Password.");
            }

        }

    });

});
