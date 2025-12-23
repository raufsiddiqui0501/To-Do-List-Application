const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">${taskInput.value}</span>
        <div class="task-actions">
            <button class="edit-btn" onclick="editTask(this)">Edit</button>
            <button class="delete-btn" onclick="deleteTask(this)">X</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function toggleTask(task) {
    task.parentElement.classList.toggle("completed");
}

function editTask(btn) {
    const taskText = btn.parentElement.previousElementSibling;
    const newText = prompt("Edit your task:", taskText.innerText);

    if (newText !== null && newText.trim() !== "") {
        taskText.innerText = newText;
    }
}

function resetTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        taskList.innerHTML = "";
    }
}