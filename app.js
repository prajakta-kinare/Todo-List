// Get HTML Elements
const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const clearButton = document.getElementById("clear-completed");

const filterButtons = document.querySelectorAll("[data-filter]");

// Store tasks in an array
let tasks = load();

// Current filter
let currentFilter = "all";


// 1. Load Tasks from LocalStorage
function load() {

    try {
        const savedTasks = JSON.parse(localStorage.getItem("tasks"));

        return Array.isArray(savedTasks) ? savedTasks : [];

    } catch (error) {

        return [];

    }
}


// 2. Save Tasks to LocalStorage
function save() {

    try {

        localStorage.setItem("tasks", JSON.stringify(tasks));

    } catch (error) {

        console.error("Unable to save tasks:", error);

    }

}


// 3. Display Tasks
function render() {

    list.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;

    });


    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.done) {
            li.classList.add("done");
        }


        // Task Text
        const span = document.createElement("span");

        span.textContent = task.text;


        // Done / Undo Button
        const toggleButton = document.createElement("button");

        toggleButton.textContent = task.done ? "Undo" : "Done";

        toggleButton.dataset.action = "toggle";


        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.dataset.action = "delete";


        // Add Elements
        li.append(span, toggleButton, deleteButton);

        list.appendChild(li);

    });


    // Update Remaining Tasks Counter
    const remainingTasks = tasks.filter(function(task) {

        return !task.done;

    }).length;

    count.textContent = remainingTasks + " tasks left";

}


// 4. Add New Tasks
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = input.value.trim();

    // Prevent Empty Tasks
    if (!taskText) {
        input.focus();
        return;
    }


    // Create New Task
    const newTask = {

        id: Date.now(),

        text: taskText,

        done: false

    };


    tasks.push(newTask);

    input.value = "";

    save();

    render();

    input.focus();

});


// 5. Complete and Delete Tasks
list.addEventListener("click", function(event) {

    const action = event.target.dataset.action;

    if (!action) {
        return;
    }


    const li = event.target.closest("li");

    if (!li) {
        return;
    }

    const id = Number(li.dataset.id);


    // Delete Task
    if (action === "delete") {

        tasks = tasks.filter(function(task) {

            return task.id !== id;

        });

    }


    // Complete or Undo Task
    if (action === "toggle") {

        tasks.forEach(function(task) {

            if (task.id === id) {

                task.done = !task.done;

            }

        });

    }


    save();

    render();

});


// 6. Filter Tasks
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;


        // Highlight Active Filter
        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        render();

    });

});


// 7. Clear Completed Tasks
clearButton.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {

        return !task.done;

    });

    save();

    render();

});


// 8. Initial Display
document.querySelector('[data-filter="all"]').classList.add("active");

render();