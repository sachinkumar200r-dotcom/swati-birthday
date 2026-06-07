const music = document.getElementById("bgMusic");

music.volume = 0.02;
music.play().catch(() => {});

const blowBtn = document.getElementById("blowBtn");
const nextBtn = document.getElementById("nextBtn");
const wishText = document.getElementById("wishText");

const cake = document.getElementById("cake");
console.log(cake);

blowBtn.addEventListener("click", () => {

    // Cake change
    cake.src = "cake-off.png";
    document.querySelector(".flames").style.display="none";

    // Smoke effect
    for(let i=0; i<7; i++){

        const smoke = document.createElement("div");

        smoke.classList.add("smoke");

        smoke.style.left =
        (45 + i*4) + "%";

        document.querySelector(".cake-box")
        .appendChild(smoke);

        setTimeout(()=>{
            smoke.remove();
        },2000);

    }

    // Hide blow button
    blowBtn.style.display = "none";

    // Show text
    wishText.style.display = "block";

    // Show next button
    nextBtn.style.display = "inline-block";

});

nextBtn.addEventListener("click", () => {

    window.location.href = "page6.html";

});