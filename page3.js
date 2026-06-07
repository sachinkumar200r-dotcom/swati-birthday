console.log("JS Loaded");

const music = document.getElementById("bgMusic");

music.volume = 0.02;

music.play().catch(() => {});

const btn = document.getElementById("pictureBtn");

console.log(btn);
const flash = document.getElementById("flash");
const sound = document.getElementById("cameraSound");

/* Floating Hearts */

for(let i=0;i<25;i++){

    let heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left =
    Math.random()*100 + "%";

    heart.style.animationDuration =
    (Math.random()*6+4) + "s";

    heart.style.fontSize =
    (Math.random()*25+15) + "px";

    document.body.appendChild(heart);
}

/* Camera Flash */

btn.addEventListener("click", () => {

    flash.style.opacity = "1";

    sound.play();
    setTimeout(() => {

        flash.style.opacity = "0";

    },300);

    setTimeout(() => {

        window.location.href = "page4.html";

    },800);

});