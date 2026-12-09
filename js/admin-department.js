
document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("departmentForm");
    let name = document.getElementById("departmentName");
    let head = document.getElementById("departmentHead");
    let description = document.getElementById("description");
    let table = document.getElementById("departmentTable");
    let search = document.getElementById("searchDepartment");

    let departments = JSON.parse(localStorage.getItem("departments")) || [];
    let editIndex = -1;

    /* Save Department in LocalStorage */

    function saveData() {
        localStorage.setItem("departments", JSON.stringify(departments));
    }

    /* Display Department Records */

    function display(data = departments) {

        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="4">No department records available.</td>
                </tr>`;
            return;
        }

        data.forEach(function (d) {

            let index = departments.indexOf(d);

            table.innerHTML += `
                <tr>
                    <td>${d.name}</td>
                    <td>${d.head}</td>
                    <td>${d.description}</td>
                    <td>
                        <button class="edit-button"
                        onclick="editDepartment(${index})">Edit</button>

                        <button class="delete-button"
                        onclick="deleteDepartment(${index})">Delete</button>
                    </td>
                </tr>`;
        });
    }

    /* Add Department */

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        let department = {
            name: name.value,
            head: head.value.trim(),
            description: description.value.trim()
        };

        if (departments.some(d => d.name === department.name)) {
            alert("Department already exists.");
            return;
        }

        departments.push(department);

        saveData();
        display();
        form.reset();

        alert("Department added successfully.");
    });

    /* Edit Department */

    window.editDepartment = function (index) {

        editIndex = index;

        name.value = departments[index].name;
        head.value = departments[index].head;
        description.value = departments[index].description;
    };

    /* Update Department */

    document.getElementById("updateButton").addEventListener("click", function () {

        if (editIndex === -1) {
            alert("Please select department to edit.");
            return;
        }

        if (!form.reportValidity()) return;

        if (departments.some((d, i) =>
            d.name === name.value && i !== editIndex)) {
            alert("Department already exists.");
            return;
        }

        departments[editIndex] = {
            name: name.value,
            head: head.value.trim(),
            description: description.value.trim()
        };

        saveData();
        display();
        form.reset();

        editIndex = -1;

        alert("Department updated successfully.");
    });

    /* Delete Department */

    window.deleteDepartment = function (index) {

        if (confirm("Are you sure you want to delete this department?")) {

            departments.splice(index, 1);

            saveData();
            display();

            if (editIndex === index) {
                form.reset();
                editIndex = -1;
            } else if (editIndex > index) {
                editIndex--;
            }

            alert("Department deleted successfully.");
        }
    };

    /* Search Department */

    document.getElementById("searchButton").addEventListener("click", function () {

        let value = search.value;

        let result = departments.filter(function (d) {
            return value === "" || d.name === value;
        });

        display(result);
    });

    /* Show All Records */

    search.addEventListener("change", function () {

        display(search.value
            ? departments.filter(d => d.name === search.value)
            : departments);
    });

    /* Clear Form */

    form.addEventListener("reset", function () {
        editIndex = -1;
    });

    /* Load Saved Records */

    display();

});
