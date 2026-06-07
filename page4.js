const music = document.getElementById("bgMusic");
const printSound = document.getElementById("printSound");

console.log("page4 js loaded");

music.volume = 0.02;

music.play().catch(() => {});

document.getElementById("nextBtn")
.onclick = function(){

    window.location.href = "page5.html";

};