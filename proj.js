
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Veuillez entrer une tâche !");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        priority: priority.value,
        status: "todo"
    };

    tasks.push(task);

    taskInput.value = "";

    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function displayTasks() {

    const todo = document.getElementById("todo");
    const doing = document.getElementById("doing");
    const done = document.getElementById("done");

    todo.innerHTML = "";
    doing.innerHTML = "";
    done.innerHTML = "";

    tasks.forEach(task => {

        const card = document.createElement("div");
        card.className = "task";

        const title = document.createElement("p");
        title.textContent = task.title;

        const badge = document.createElement("span");
        badge.className = "priority " + task.priority;
        badge.textContent = task.priority;

        const actions = document.createElement("div");
        actions.className = "actions";

        if (task.status !== "done") {

            const moveBtn = document.createElement("button");

            moveBtn.textContent =
                task.status === "todo" ? "In Progress →" : "Done →";

            moveBtn.addEventListener("click", function() {

                if (task.status === "todo") {
                    task.status = "doing";
                } else {
                    task.status = "done";
                }

                saveTasks();
                displayTasks();
            });

            actions.appendChild(moveBtn);
        }

        if (task.status !== "todo") {

            const backBtn = document.createElement("button");
            backBtn.textContent = "← Back";

            backBtn.addEventListener("click", function() {

                if (task.status === "done") {
                    task.status = "doing";
                } else {
                    task.status = "todo";
                }

                saveTasks();
                displayTasks();
            });

            actions.appendChild(backBtn);
        }

       
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        actions.appendChild(deleteBtn);

        card.appendChild(title);
        card.appendChild(badge);
        card.appendChild(actions);

    
        if (task.status === "todo") {
            todo.appendChild(card);
        } else if (task.status === "doing") {
            doing.appendChild(card);
        } else {
            done.appendChild(card);
        }

    });

  
    [todo, doing, done].forEach(column => {
        if (column.children.length === 0) {
            const message = document.createElement("p");
            message.className = "empty";
            message.textContent = "No tasks yet";
            column.appendChild(message);
        }
    });

    updateStats();
}


function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}


function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.status === "done"
    ).length;

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("total").textContent = total;

    document.getElementById("completed").textContent = completed;

    document.getElementById("progress").textContent = progress + "%";
}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


displayTasks();
