"use strict";

/* ==========================================
   Moon's Korean Games
   Verb Roulette v1
========================================== */

const canvas = document.createElement("canvas");
canvas.id = "wheelCanvas";
canvas.width = 620;
canvas.height = 620;

document
    .getElementById("rouletteContainer")
    .appendChild(canvas);

const ctx = canvas.getContext("2d");

let words = [];
let angle = 0;
let speed = 0;
let spinning = false;

/* 색상 */

const colors = [
    "#F44336",
    "#FF9800",
    "#FFEB3B",
    "#4CAF50",
    "#00BCD4",
    "#2196F3",
    "#3F51B5",
    "#9C27B0",
    "#E91E63",
    "#795548"
];

/* -----------------------------
   JSON 불러오기
------------------------------ */

async function loadWords() {

    const response = await fetch("../../data/verbs.json");

    words = await response.json();

    drawWheel();

}

loadWords();

/* -----------------------------
   룰렛 그리기
------------------------------ */

function drawWheel() {

    if (words.length === 0) return;

    const cx = 310;
    const cy = 310;
    const radius = 280;

    const slice = (Math.PI * 2) / words.length;

    ctx.clearRect(0,0,620,620);

    for(let i=0;i<words.length;i++){

        const start = angle + i * slice;
        const end = start + slice;

        ctx.beginPath();

        ctx.moveTo(cx,cy);

        ctx.arc(
            cx,
            cy,
            radius,
            start,
            end
        );

        ctx.fillStyle =
            colors[i % colors.length];

        ctx.fill();

   ctx.save();

// 글자 위치
ctx.translate(cx, cy);

// 현재 조각의 가운데 각도
let textAngle = start + slice / 2;

// 아래쪽 반원에 있는 글자는 뒤집어서 항상 똑바로 보이게
if (
    textAngle > Math.PI / 2 &&
    textAngle < Math.PI * 1.5
) {
    textAngle += Math.PI;
}

ctx.rotate(textAngle);

ctx.fillStyle = "white";

ctx.font = "bold 24px 'Malgun Gothic'";

ctx.textAlign = "center";

ctx.textBaseline = "middle";

ctx.shadowColor = "black";
ctx.shadowBlur = 6;

ctx.fillText(
    words[i],
    radius - 45,
    0
);

ctx.restore();

    }

    /* 가운데 */

    ctx.beginPath();

    ctx.arc(
        cx,
        cy,
        35,
        0,
        Math.PI*2
    );

    ctx.fillStyle="#FFD54F";

    ctx.fill();

}

/* -----------------------------
   애니메이션
------------------------------ */

let lastTickAngle = 0;

function animate(){

    if(!spinning) return;

    angle += speed;

    speed *= 0.988; // Slightly smoother deceleration

    drawWheel();

    // Tick sound logic
    const slice = (Math.PI * 2) / words.length;
    const currentTick = Math.floor(angle / slice);
    if (currentTick !== lastTickAngle) {
        playClick();
        lastTickAngle = currentTick;
    }

    if(speed < 0.0015){

        spinning=false;

        speed=0;

        const btn = document.getElementById("spinButton");
        if (btn) btn.classList.remove("spinning");

        chooseWinner();

        return;

    }

    requestAnimationFrame(animate);

}

/* -----------------------------
   Spin
------------------------------ */

document
.getElementById("spinButton")
.addEventListener("click",()=>{

    if(spinning) return;

    // Reset winner animation
    const panel = document.getElementById("winnerText");
    if (panel) {
        panel.classList.remove("winner-animation");
        panel.innerHTML = "Spinning...";
    }

    speed = Math.random() * 0.25 + 0.4; // Varied speed

    spinning=true;

    const btn = document.getElementById("spinButton");
    if (btn) btn.classList.add("spinning");

    lastTickAngle = Math.floor(angle / ((Math.PI * 2) / words.length));

    animate();

});

/* -----------------------------
   Shuffle
------------------------------ */

document
.getElementById("shuffleButton")
.addEventListener("click",()=>{

    words.sort(()=>Math.random()-0.5);

    drawWheel();

});

/* -----------------------------
   Winner
------------------------------ */

function chooseWinner(){

    const slice =
        (Math.PI*2)/words.length;

    let pointer =
        (-Math.PI/2-angle)%(Math.PI*2);

    if(pointer<0)
        pointer+=Math.PI*2;

    const index =
        Math.floor(pointer/slice);

    const winner =
        words[index];

    const panel =
        document.getElementById("winnerText");

    panel.innerHTML="🎉 "+winner;

    panel.classList.add(
        "winner-animation"
    );

    celebrate();

}