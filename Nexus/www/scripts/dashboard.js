import "./perfillogo.js";
import { testConnection } from "./supabase.js";



testConnection();
const completedtasks = JSON.parse(localStorage.getItem("nexusTasks")) || [];
const habits = JSON.parse(localStorage.getItem("nexusHabits")) || [];
const goals = JSON.parse(localStorage.getItem("nexusGoals")) || [];

const completedtaskscountdisplay = document.getElementById("completedTasksCount");
const goalscountdisplay = document.getElementById("activeGoalsCount");
const hobiescount = document.getElementById("completedHabitsCount");
const progressCircle = document.querySelector(".progress-value");
const progressDisplay = document.getElementById("goalsProgressDisplay");


// Contar tarefas concluídas
const completedTasksCount = completedtasks.filter(task => task.completed).length;

// Contar objetivos ativos
const activeGoalsCount = goals.filter(goal => goal.progress < 100).length;

const averageGoalsProgress = activeGoalsCount > 0
    ? goals
        .filter(goal => goal.progress < 100)
        .reduce((sum, prog) => sum + prog.progress, 0) / activeGoalsCount
    : 0;




const progress = Math.min(100, Math.max(0, averageGoalsProgress));

progressCircle.style.strokeDashoffset = 314.16 - (314.16 * progress / 100);

progressDisplay.textContent = `${Math.round(progress)}%`;

// Contar hábitos concluídos hoje
const today = new Date();
const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

const completedHabitsCount = habits.filter(habit =>
    habit.completedDates.includes(todayString)
).length;


// Mostrar os resultados no Dashboard
completedtaskscountdisplay.textContent = completedTasksCount;
goalscountdisplay.textContent = activeGoalsCount;
hobiescount.textContent = completedHabitsCount;

