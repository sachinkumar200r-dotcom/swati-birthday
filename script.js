console.log("JS Working");

const music = document.getElementById("bgMusic");

document.addEventListener("click", () => {

    music.volume = 0.05;

    music.play();

}, { once: true });

const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yesBtn");
const card = document.querySelector(".card");

yesBtn.addEventListener("click", () => {
    window.location.href = "page2.html";
});

function moveButton() {

    const cardRect = card.getBoundingClientRect();

    const x = Math.random() * (cardRect.width - noBtn.offsetWidth - 50);

    const y = Math.random() * (cardRect.height - noBtn.offsetHeight - 50);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveButton);

noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveButton();
});

for(let i = 0; i < 20; i++){

    let glow = document.createElement("div");

    glow.classList.add("glow");

    glow.style.left = Math.random()*100 + "%";
    glow.style.top = Math.random()*100 + "%";

    glow.style.animationDuration =
    (Math.random()*5+3) + "s";

    card.appendChild(glow);
}