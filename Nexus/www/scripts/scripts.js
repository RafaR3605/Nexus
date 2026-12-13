import "./perfillogo.js";
let secondsRemaining = 1500;
let timerInterval = null;
localStorage.getItem("nexusGoals")

const timerDisplay = document.querySelector(".timer");

const btn = document.getElementById("btn");
const article = document.querySelector(".card.focus");

 btn.addEventListener("click", () => {
    if (timerInterval === null) {
        startTimer();
    } else {
        pauseTimer();
    }
    });

// Converte os segundos para MM:SS
function updateTimerDisplay() {
    let minutes = Math.floor(secondsRemaining / 60);
    let seconds = secondsRemaining % 60;

   timerDisplay.textContent= `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
function startTimer() {

    // CORREÇÃO 2:
    // Impede criar vários setInterval ao clicar repetidamente.
    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(() => {
        if (secondsRemaining > 0) {
            secondsRemaining--;
            updateTimerDisplay();
        } else {
            pauseTimer();
        }
    }, 1000);

    if (!document.getElementById("resetBtn")) {
        const btn2=document.createElement("button");
        btn2.textContent="Reiniciar o contador";
        btn2.id = "resetBtn";
        btn2.addEventListener("click", resetTimer);
        article.append(btn2);
    }
    // Altera o texto do botão principal
    btn.textContent = "Pausar";
   

   
}
function pauseTimer() {
    btn.textContent="Retomar Foco";
    clearInterval(timerInterval)
    timerInterval=null;

}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval=null;
    secondsRemaining=1500;
    const resetButton = document.getElementById("resetBtn");

    if (resetButton) {
        resetButton.remove();
    }
    timerDisplay.textContent = `${String(Math.floor(secondsRemaining / 60)).padStart(2, "0")}:${String(secondsRemaining % 60).padStart(2, "0")}`;
   
}

