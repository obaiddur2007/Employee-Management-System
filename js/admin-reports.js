document.addEventListener("DOMContentLoaded", function () {

    let buttons =
        document.querySelectorAll(".report-card button");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            let page =
                button.getAttribute("data-page");

            window.location.href = page;

        });

    });

});