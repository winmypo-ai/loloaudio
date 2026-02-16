const btn = document.getElementById("playBtn");
const audio = document.getElementById("bgAudio");

let playing = false;

btn.addEventListener("click", () => {
  if (!playing) {
    audio.play();
    btn.querySelector("span").textContent = "Pausar";
    playing = true;
  } else {
    audio.pause();
    btn.querySelector("span").textContent = "Começar";
    playing = false;
  }
});
