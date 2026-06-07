const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("birthdayAudio");

playBtn.addEventListener("click", () => {
    audio.play();
    playBtn.innerHTML = "🎙️ Playing Your Message...";
});