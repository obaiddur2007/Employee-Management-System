
/* Employee Registration JavaScript */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");
    const captchaCode = document.getElementById("captchaCode");
    const captchaInput = document.getElementById("captchaInput");
    const refreshCaptcha = document.getElementById("refreshCaptcha");

    let captcha = "";

    function generateCaptcha() {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
        captcha = "";

        for (let i = 0; i < 6; i++) {
            captcha += chars[Math.floor(Math.random() * chars.length)];
        }

        captchaCode.textContent = captcha;
    }

    generateCaptcha();

    refreshCaptcha.addEventListener("click", function () {
        generateCaptcha();
        captchaInput.value = "";
    });

    document.querySelectorAll(".password-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const input = document.getElementById(button.dataset.target);
            input.type = input.type === "password" ? "text" : "password";
            button.textContent = input.type === "password" ? "Show" : "Hide";
        });
    });

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const value = id => document.getElementById(id).value.trim();

        if (captchaInput.value !== captcha) {
            alert("Invalid CAPTCHA.");
            generateCaptcha();
            captchaInput.value = "";
            return;
        }

        if (value("password").length < 6 ||
            !/^[0-9]{10}$/.test(value("mobile")) ||
            !/^[0-9]{6}$/.test(value("pinCode"))) {
            alert("Please enter valid details.");
            return;
        }

        const employee = {};

        ["employeeId", "firstName", "gender", "dob", "mobile",
         "email", "country", "state", "district", "pinCode",
         "department", "designation", "joiningDate",
         "username", "password"].forEach(id => {
            employee[id] = value(id);
        });

        let employees = JSON.parse(localStorage.getItem("employees")) || [];

        if (employees.some(emp => emp.employeeId === employee.employeeId ||
                                  emp.username === employee.username)) {
            alert("Employee ID or Username already exists.");
            return;
        }

        employees.push(employee);
        localStorage.setItem("employees", JSON.stringify(employees));
        localStorage.setItem("employeeData", JSON.stringify(employee));

        alert("Registration successful!");
        window.location.href = "login.html";

    });

});
