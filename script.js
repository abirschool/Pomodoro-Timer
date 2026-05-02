const timeLeft = document.querySelector(".timer");
const title = document.querySelector(".title");
const startBtn = document.querySelector(".start-btn");
const pauseBtn = document.querySelector(".pause-btn");
const resetBtn = document.querySelector(".reset-btn");

const lowerBreakBtn = document.querySelector(".lower-break");
const increaseBreakBtn = document.querySelector(".increase-break");
const lowerSessionBtn = document.querySelector(".lower-session");
const increaseSessionBtn = document.querySelector(".increase-session");

const breakTimeDisplay = document.querySelector(".break-feedback");
const sessionTimeDisplay = document.querySelector(".session-feedback");

let breakTime = 5;
let sessionTime = 25;
let timer = null;
let remainingSeconds = sessionTime * 60;
let isBreakTime = false;

let isStarted = false;

const breakTimeChanges = 5;
const sessionTimeChanges = 5;

const clickSFX = new Audio("Button Click SFX.mp3");
clickSFX.preload = "auto";

const timerEndSFX = new Audio("Goal SFX.mp3");

function UpdateDisplay(){
    breakTimeDisplay.textContent = breakTime;
    sessionTimeDisplay.textContent = sessionTime;
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timeLeft.textContent = `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    title.textContent = `Pomodoro Timer (${isBreakTime ? "Break" : "Session"})`;

    
}

lowerBreakBtn.addEventListener("click", () => {
    playClickSFX();

    if (isStarted){
        return;
    }

    if(breakTime <= 0){
        return;
    }

    breakTime -= breakTimeChanges;
    if (isBreakTime){
        remainingSeconds = breakTime * 60;
    }
    UpdateDisplay();

});

increaseBreakBtn.addEventListener("click", () => {
    playClickSFX();
    if (isStarted){
        return;
    }

    if (breakTime >= 15){
        return;
    }
    
    breakTime += breakTimeChanges;  
    if (isBreakTime){
        remainingSeconds = breakTime * 60;
    }
    UpdateDisplay();
});

lowerSessionBtn.addEventListener("click", () => {

    playClickSFX();
    if (isStarted){
        return;
    }

    if(sessionTime <= 0){
        return;
    }


    sessionTime -= sessionTimeChanges;
    if (!isBreakTime){
        remainingSeconds = sessionTime * 60;
    }
    UpdateDisplay();
});

increaseSessionBtn.addEventListener("click", () => {

    playClickSFX();
    if (isStarted){
        return;
    }

    if (sessionTime >= 60){
        return;
    }

    sessionTime += sessionTimeChanges;
    if (!isBreakTime){
        remainingSeconds = sessionTime * 60;
    }
    UpdateDisplay();
});

startBtn.addEventListener("click", () => {

    playClickSFX();
    if (isStarted){
        return;
    }

    isStarted = true;

    timer = setInterval(() => {
        if (remainingSeconds <= 0){
            isBreakTime = !isBreakTime;
            remainingSeconds = (isBreakTime ? breakTime : sessionTime) * 60;
            playTimerEndSFX();
            UpdateDisplay();
            return;
        }

        remainingSeconds--;
        UpdateDisplay();
    }, 1000);
});

pauseBtn.addEventListener("click", () => {
    playClickSFX();
    if (!isStarted){
        return;
    }

    clearInterval(timer);
    timer = null;
    isStarted = false;
});

resetBtn.addEventListener("click", () => {
    playClickSFX();
    clearInterval(timer);
    timer = null;
    isStarted = false;
    isBreakTime = false;
    remainingSeconds = sessionTime * 60;
    UpdateDisplay();
});

function playClickSFX(){
    clickSFX.currentTime = 0;
    clickSFX.play();
}

function playTimerEndSFX(){
    timerEndSFX.currentTime = 0;
    timerEndSFX.play();
}

UpdateDisplay();

