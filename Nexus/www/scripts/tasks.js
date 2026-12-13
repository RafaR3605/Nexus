import "./perfillogo.js";
// ==========================================
// 1. SELECIONAR ELEMENTOS HTML
// ==========================================

const newTaskInput = document.getElementById("newTaskInput");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");

const todayTasks = document.getElementById("todayTasks");
const laterTasks = document.getElementById("laterTasks");
const completedTasks = document.getElementById("completedTasks");


// ==========================================
// 2. VARIÁVEIS
// ==========================================

let tasks = JSON.parse(localStorage.getItem("nexusTasks")) || [];


// ==========================================
// 3. ADICIONAR TAREFA
// ==========================================

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    const title = newTaskInput.value.trim();
    const date = taskDate.value;

    if (title === "") {
        alert("Escreve o nome da tarefa!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        date: date,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    newTaskInput.value = "";
    taskDate.value = "";
}


// Permitir adicionar com Enter
newTaskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});


// ==========================================
// 4. GUARDAR TAREFAS
// ==========================================

function saveTasks() {
    localStorage.setItem("nexusTasks", JSON.stringify(tasks));
}


// ==========================================
// 5. MOSTRAR TAREFAS
// ==========================================

function renderTasks() {

    todayTasks.innerHTML = "";
    laterTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    const today = new Date();
    const todayString =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    tasks.forEach(task => {

        const taskElement = document.createElement("div");
        taskElement.classList.add("task");

        const title = document.createElement("span");
        title.textContent = task.title;

        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        // Botão concluir
        const completeBtn = document.createElement("button");
        completeBtn.type = "button";
        completeBtn.textContent = task.completed ? "↩" : "✓";
        completeBtn.title = task.completed ? "Reabrir tarefa" : "Concluir tarefa";

        completeBtn.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Botão apagar
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "🗑";
        deleteBtn.title = "Apagar tarefa";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        actions.append(completeBtn, deleteBtn);
        taskElement.append(title, actions);

        // Distribuir tarefa pela secção correta
        if (task.completed) {
            completedTasks.append(taskElement);
        } else if (task.date === todayString) {
            todayTasks.append(taskElement);
        } else {
            laterTasks.append(taskElement);
        }
    });
}


// ==========================================
// 6. CARREGAR TAREFAS AO ABRIR A PÁGINA
// ==========================================

renderTasks();

