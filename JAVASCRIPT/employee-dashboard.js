```javascript
document.addEventListener("DOMContentLoaded", function () {

    let buttons = document.querySelectorAll(".module-card button");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            let page = button.getAttribute("data-page");

            if (page) {
                window.location.href = page;
            }

        });

    });

});
```