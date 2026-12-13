import "./perfillogo.js";

console.log("O habits.js está a funcionar!");

// ==========================================
// 1. ELEMENTOS HTML
// ==========================================

const habitForm = document.getElementById("habitForm");
const habitName = document.getElementById("habitName");
const habitsList = document.getElementById("habitsList");


// ==========================================
// 2. CARREGAR HÁBITOS
// ==========================================

let habits = JSON.parse(localStorage.getItem("nexusHabits")) || [];


// ==========================================
// 3. FUNÇÕES DE DATA
// ==========================================

function getDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getToday() {
    return getDateString(new Date());
}


// ==========================================
// 4. ADICIONAR HÁBITO
// ==========================================

habitForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = habitName.value.trim();

    if (name === "") return;

    const newHabit = {
        id: Date.now(),
        name: name,
        completedDates: []
    };

    habits.push(newHabit);

    saveHabits();
    renderHabits();

    habitForm.reset();
});


// ==========================================
// 5. GUARDAR HÁBITOS
// ==========================================

function saveHabits() {
    localStorage.setItem("nexusHabits", JSON.stringify(habits));
}


// ==========================================
// 6. CALCULAR SEQUÊNCIA DE DIAS
// ==========================================

function calculateStreak(habit) {
    const completedDates = new Set(habit.completedDates);

    let currentDate = new Date();
    let streak = 0;

    // Se ainda não foi concluído hoje,
    // começamos a contar a partir de ontem.
    if (!completedDates.has(getDateString(currentDate))) {
        currentDate.setDate(currentDate.getDate() - 1);
    }

    while (completedDates.has(getDateString(currentDate))) {
        streak++;

        currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
}


// ==========================================
// 7. MOSTRAR HÁBITOS
// ==========================================

function renderHabits() {

    habitsList.innerHTML = "";

    if (habits.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Ainda não tens hábitos. Cria o teu primeiro!";
        message.classList.add("subtitle");

        habitsList.append(message);
        return;
    }

    habits.forEach(habit => {

        // Cartão
        const habitCard = document.createElement("div");
        habitCard.classList.add("habit-item");

        // Nome
        const name = document.createElement("h3");
        name.textContent = habit.name;

        // Sequência
        const streak = document.createElement("p");
        streak.classList.add("subtitle");

        function updateStreak() {
            const days = calculateStreak(habit);
            streak.textContent = `🔥 ${days} ${days === 1 ? "dia consecutivo" : "dias consecutivos"}`;
        }

        updateStreak();

        // Histórico dos últimos 7 dias
        const history = document.createElement("div");
        history.classList.add("habit-history");

        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);

            const dateString = getDateString(date);
            const dayLetter = date.toLocaleDateString("pt-PT", {
                weekday: "short"
            }).slice(0, 1).toUpperCase();

            const day = document.createElement("div");
            day.classList.add("habit-day");

            const label = document.createElement("span");
            label.textContent = dayLetter;

            const mark = document.createElement("span");
            mark.textContent = habit.completedDates.includes(dateString) ? "✓" : "·";

            if (habit.completedDates.includes(dateString)) {
                day.classList.add("completed");
            }

            day.append(label, mark);
            history.append(day);
        }

        // Botão concluir hoje
        const completeBtn = document.createElement("button");
        completeBtn.type = "button";

        const completedToday = habit.completedDates.includes(getToday());

        completeBtn.textContent = completedToday
            ? "✓ Feito hoje"
            : "Marcar como feito";

        completeBtn.classList.toggle("habit-done", completedToday);

        completeBtn.addEventListener("click", () => {
            const today = getToday();

            if (habit.completedDates.includes(today)) {
                habit.completedDates = habit.completedDates.filter(
                    date => date !== today
                );
            } else {
                habit.completedDates.push(today);
            }

            saveHabits();
            renderHabits();
        });

        // Botão apagar
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "🗑 Apagar";

        deleteBtn.addEventListener("click", () => {
            habits = habits.filter(item => item.id !== habit.id);

            saveHabits();
            renderHabits();
        });

        // Juntar elementos
        habitCard.append(
            name,
            streak,
            history,
            completeBtn,
            deleteBtn
        );

        habitsList.append(habitCard);
    });
}


// ==========================================
// 8. INICIALIZAR
// ==========================================

renderHabits();
