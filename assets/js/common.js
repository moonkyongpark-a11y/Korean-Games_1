/*
=========================================
Moon's Korean Games
Common JavaScript
=========================================
*/

"use strict";

/* =======================================
   페이지가 열리면 실행
======================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🌙 Moon's Korean Games");

    fadeIn();

    cardAnimation();

});


/* =======================================
   화면 페이드인
======================================= */

function fadeIn() {

    document.body.style.opacity = "0";

    document.body.style.transition = "opacity .8s";

    setTimeout(() => {

        document.body.style.opacity = "1";

    }, 100);

}


/* =======================================
   게임 카드 Hover 효과
======================================= */

function cardAnimation() {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            playHover();

        });

    });

}


/* =======================================
   Hover 효과음
======================================= */

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, type, duration, volume = 0.1) {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}

function playHover() {
    playTone(800, "sine", 0.1, 0.05);
}


/* =======================================
   클릭 효과음
======================================= */

function playClick() {
    playTone(1200, "sine", 0.05, 0.1);
}


/* =======================================
   승리 효과음
======================================= */

function playWinner() {
    playTone(440, "triangle", 0.1, 0.2);
    setTimeout(() => playTone(554.37, "triangle", 0.1, 0.2), 100);
    setTimeout(() => playTone(659.25, "triangle", 0.4, 0.2), 200);
}


/* =======================================
   홈으로 이동
======================================= */

function goHome() {

    window.location.href = "../../index.html";

}


/* =======================================
   페이지 이동
======================================= */

function goTo(url) {

    playClick();

    window.location.href = url;

}


/* =======================================
   전체화면
======================================= */

function toggleFullscreen() {

    if (!document.fullscreenElement) {

        document.documentElement.requestFullscreen();

    } else {

        document.exitFullscreen();

    }

}


/* =======================================
   랜덤 숫자
======================================= */

function random(min, max) {

    return Math.floor(Math.random() * (max - min + 1)) + min;

}


/* =======================================
   축하 메세지
======================================= */

function showMessage(text) {

    let popup = document.createElement("div");

    popup.innerText = text;

    popup.style.position = "fixed";

    popup.style.left = "50%";

    popup.style.top = "50%";

    popup.style.transform = "translate(-50%,-50%)";

    popup.style.background = "#FFD54F";

    popup.style.color = "#111";

    popup.style.padding = "25px 60px";

    popup.style.borderRadius = "18px";

    popup.style.fontSize = "42px";

    popup.style.fontWeight = "bold";

    popup.style.boxShadow = "0 0 30px gold";

    popup.style.zIndex = "9999";

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.remove();

    }, 2000);

}


/* =======================================
   폭죽
======================================= */

function celebrate() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9998";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let width, height;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const particles = [];

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.velocity = {
                x: (Math.random() - 0.5) * 10,
                y: (Math.random() - 0.5) * 10
            };
            this.alpha = 1;
            this.friction = 0.98;
            this.gravity = 0.2;
        }

        draw() {
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            this.velocity.x *= this.friction;
            this.velocity.y *= this.friction;
            this.velocity.y += this.gravity;
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= 0.01;
        }
    }

    function createFirework(x, y) {
        const colors = ["#FFD700", "#FF4500", "#FF1493", "#00BFFF", "#7CFC00"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 30; i++) {
            particles.push(new Particle(x, y, color));
        }
    }

    function animate() {
        if (Date.now() > end && particles.length === 0) {
            canvas.remove();
            window.removeEventListener("resize", resize);
            return;
        }

        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, width, height);

        if (Date.now() < end && Math.random() < 0.1) {
            createFirework(Math.random() * width, Math.random() * height * 0.7);
        }

        particles.forEach((particle, index) => {
            if (particle.alpha <= 0) {
                particles.splice(index, 1);
            } else {
                particle.update();
                particle.draw();
            }
        });
    }

    animate();
    playWinner();
}


/* =======================================
   버전
======================================= */

const VERSION = "1.0.0";

console.log("Version :", VERSION);