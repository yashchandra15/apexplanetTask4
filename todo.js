let tasks =
    JSON.parse(localStorage.getItem("tasks"))
    || [];

export function addTask() {

    const input =
        document.getElementById("taskInput");

    if (input.value.trim() === "")
        return;

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveTasks();
    renderTasks();
}

export function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    renderTasks();
}

export function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

export function renderTasks() {

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        taskList.innerHTML += `
        <div class="todo-item">

            <span class="${
                task.completed
                ? "completed"
                : ""
            }">

                ${task.text}

            </span>

            <div>

                <button
                onclick="toggleTask(${index})">
                ✓
                </button>

                <button
                onclick="deleteTask(${index})">
                ✕
                </button>

            </div>

        </div>
        `;
    });
}