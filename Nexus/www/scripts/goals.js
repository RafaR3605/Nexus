import "./perfillogo.js";
// ==========================================
// 1. ELEMENTOS HTML
// ==========================================

const goalForm = document.getElementById("goalForm");
const goalTitle = document.getElementById("goalTitle");
const goalDescription = document.getElementById("goalDescription");
const goalDate = document.getElementById("goalDate");
const goalsList = document.getElementById("goalsList");


// ==========================================
// 2. CARREGAR OBJETIVOS GUARDADOS
// ==========================================

let goals = JSON.parse(localStorage.getItem("nexusGoals")) || [];


// ==========================================
// 3. ADICIONAR OBJETIVO
// ==========================================

goalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = goalTitle.value.trim();
    const description = goalDescription.value.trim();
    const date = goalDate.value;

    if (title === "") {
        return;
    }

    const newGoal = {
        id: Date.now(),
        title: title,
        description: description,
        date: date,
        progress: 0
    };

    goals.push(newGoal);

    saveGoals();
    renderGoals();

    goalForm.reset();
});


// ==========================================
// 4. GUARDAR OBJETIVOS
// ==========================================

function saveGoals() {
    localStorage.setItem("nexusGoals", JSON.stringify(goals));
}


// ==========================================
// 5. MOSTRAR OBJETIVOS
// ==========================================

function renderGoals() {

    goalsList.innerHTML = "";

    if (goals.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Ainda não tens objetivos. Cria o teu primeiro!";
        emptyMessage.classList.add("subtitle");

        goalsList.append(emptyMessage);
        return;
    }

    goals.forEach(goal => {

        // Cartão do objetivo
        const goalCard = document.createElement("div");
        goalCard.classList.add("goal-item");

        // Título
        const title = document.createElement("h3");
        title.textContent = goal.title;

        // Descrição
        const description = document.createElement("p");
        description.textContent = goal.description;
        description.classList.add("subtitle");

        // Data limite
        const date = document.createElement("p");
        date.classList.add("subtitle");

        if (goal.date) {
            const [year, month, day] = goal.date.split("-");
            date.textContent = `Data limite: ${day}/${month}/${year}`;
        } else {
            date.textContent = "Sem data limite";
        }

        // Progresso em percentagem
        const progressText = document.createElement("p");
        progressText.textContent = `Progresso: ${goal.progress}%`;

        // Barra de progresso
        const progressBar = document.createElement("div");
        progressBar.classList.add("goal-progress");

        const progressFill = document.createElement("div");
        progressFill.classList.add("goal-progress-fill");
        progressFill.style.width = `${goal.progress}%`;

        progressBar.append(progressFill);

        // Slider para alterar progresso
        const progressSlider = document.createElement("input");
        progressSlider.type = "range";
        progressSlider.min = 0;
        progressSlider.max = 100;
        progressSlider.value = goal.progress;
        progressSlider.classList.add("goal-slider");

        progressSlider.addEventListener("input", () => {
            goal.progress = Number(progressSlider.value);

            progressText.textContent = `Progresso: ${goal.progress}%`;
            progressFill.style.width = `${goal.progress}%`;

            saveGoals();
            updateCompletionStatus();
        });

        // Estado do objetivo
        const status = document.createElement("p");
        status.classList.add("subtitle");

        function updateCompletionStatus() {
            if (goal.progress === 100) {
                status.textContent = "✓ Objetivo concluído!";
            } else {
                status.textContent = "Em progresso";
            }
        }

        updateCompletionStatus();

        // Botão apagar
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "🗑 Apagar";

        deleteBtn.addEventListener("click", () => {
            goals = goals.filter(item => item.id !== goal.id);

            saveGoals();
            renderGoals();
        });

        // Juntar elementos ao cartão
        goalCard.append(
            title,
            description,
            date,
            progressText,
            progressBar,
            progressSlider,
            status,
            deleteBtn
        );

        goalsList.append(goalCard);
    });
}


// ==========================================
// 6. MOSTRAR OBJETIVOS AO ABRIR A PÁGINA
// ==========================================

renderGoals();

