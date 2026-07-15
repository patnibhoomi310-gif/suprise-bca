// ===============================
// Mission Briefing JavaScript
// ===============================

const startBtn = document.getElementById("startGame");
const transition = document.getElementById("transition");

// -------------------------------
// Start Mission
// -------------------------------

startBtn.addEventListener("click", startMission);

function startMission() {

    startBtn.disabled = true;
    startBtn.innerHTML = "MISSION STARTING...";

    transition.style.display = "flex";

    setTimeout(() => {

        // Next page
        window.location.href = "game1.html";

    }, 2500);
}

// -------------------------------
// Enter Key Support
// -------------------------------

document.addEventListener("keydown", function(e){

    if(e.key === "Enter"){
        startMission();
    }

});

// -------------------------------
// Button Glow Animation
// -------------------------------

let glow = true;

setInterval(() => {

    if(glow){

        startBtn.style.boxShadow =
        "0 0 25px cyan,0 0 70px cyan";

    }else{

        startBtn.style.boxShadow =
        "0 0 10px #00ffff";

    }

    glow = !glow;

},700);

// -------------------------------
// Twinkling Stars
// -------------------------------

const stars = document.getElementById("stars");

setInterval(()=>{

    stars.style.opacity = (Math.random()*0.5)+0.2;

},900);

// -------------------------------
// Love Energy Animation
// -------------------------------

const statusText = document.querySelectorAll(".status span");

let energy = statusText[1];

setInterval(()=>{

    energy.style.color =
        energy.style.color === "hotpink"
        ? "#00ff99"
        : "hotpink";

},500);

// -------------------------------
// Bubble Animation
// -------------------------------

const bubble = document.querySelector(".bubble");

setInterval(()=>{

    bubble.style.transform = "scale(1.08)";

    setTimeout(()=>{
        bubble.style.transform = "scale(1)";
    },300);

},2500);

// -------------------------------
// Random Title Glow
// -------------------------------

const title = document.querySelector("h1");

setInterval(()=>{

    title.style.textShadow =
        `0 0 ${15 + Math.random()*20}px gold`;

},400);

// -------------------------------
// Console Message 😄
// -------------------------------

console.log("%c🚀 TEDDY SOS LOADED",
"color:cyan;font-size:20px;font-weight:bold;");