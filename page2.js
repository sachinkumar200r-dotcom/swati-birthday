const music = document.getElementById("bgMusic");

music.volume = 0.05;

music.play().catch(() => {});

const hearts = document.querySelector(".hearts");

for(let i = 0; i < 30; i++){

    let heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.top = Math.random() * 100 + "%";

    heart.style.animationDuration =
    (Math.random() * 6 + 4) + "s";

    heart.style.fontSize =
    (Math.random() * 25 + 20) + "px";

    document.body.appendChild(heart);
}

document.getElementById("openBtn")
.addEventListener("click", function() {
    window.location.href = "page3.html";
});