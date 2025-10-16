const API_URL = 'http://localhost:8080/users/darshan/todos';

loadTasks();

const form = document.getElementById('todo-form');
const taskDescInput = document.getElementById('taskDesc');
const targetDateInput = document.getElementById('targetDate');
const taskList = document.getElementById('taskList');

async function loadTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    const taskCount = document.getElementById('count');
    taskCount.textContent = tasks.length;

    taskList.innerHTML = "";
    
    tasks.forEach(task => {
        const taskBox = document.createElement('li');
        taskBox.className = "task-box";

        taskBox.innerHTML = `
            <div>
                <h2>${task['id']}</h2>
                <h4>${task['description']}</h4>
                <strong>Target Date: <span>${task['targetDate']}</sapn></strong>

                <div>
                    <button class="edit-button" onclick="editTask(${task['id']}, '${task['description']}', '${task['targetDate']}')">Edit</button>
                    <button class="delete-button" onclick="deleteTask(${task['id']})">Delete</button>
                </div>
            </div>
        `;

        taskList.appendChild(taskBox);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const taskId = 0;

    fetch(API_URL)
        .then(response => console.log(response))
        .then(data => {
            taskId = data.length + 10001;
        })

    const newTask = {
        id : taskId,
        description : taskDescInput.value,
        targetDate : targetDateInput.value
    };

    await fetch(API_URL, {
        method : "POST",
        headers : { "Content-Type" : "application/json" },
        body : JSON.stringify(newTask)
    });

    taskDescInput.value = "";
    targetDateInput.value = "";
    loadTasks();
});

async function editTask(id, oldTask, oldTargetDate) {
    const newTask = prompt("Edit Task:", oldTask);
    const newTargetDate = prompt("Edit Target Date:", oldTargetDate);

    if (newTask !== null && newTargetDate !== null) {
        await fetch(`${API_URL}/${id}`, {
            method : "PUT",
            headers : { "Content-Type" : "application/json" },
            body : JSON.stringify({ description : newTask,  targetDate : newTargetDate })
        });
        loadTasks();
    }
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method : "DELETE" });
    loadTasks();
}