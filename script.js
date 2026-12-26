
// REVEAL SECTIONS

function revealSection(id) {
  const section = document.getElementById(id);

  section.classList.remove("hidden-section");
  section.style.animation = "none";

  void section.offsetWidth;

  section.style.animation = "appear .9s ease both";

  setTimeout(() => {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 100);
}

document.getElementById("startBtn").addEventListener("click", () => {
  revealSection("memories");
});

document.getElementById("letterBtn").addEventListener("click", () => {
  revealSection("letter");
});

document.getElementById("lastBtn").addEventListener("click", () => {
  revealSection("last");
});


// MUSIC PLAYER

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");

musicBtn.addEventListener("click", async () => {

  if (music.paused) {

    try {
      await music.play();
      musicBtn.textContent = "Ⅱ Pause";

    } catch (error) {
      musicStatus.textContent = "Check the audio link ❤️";
    }

  } else {

    music.pause();
    musicBtn.textContent = "♫ Play";

  }

});

music.addEventListener("ended", () => {
  musicBtn.textContent = "♫ Play";
});

music.addEventListener("error", () => {
  musicStatus.textContent = "Check the audio link ❤️";
});


// CONFETTI

const confetti = document.getElementById("confetti");

const colors = [
  "#f4d58d",
  "#e9a8c4",
  "#9db6e8",
  "#fffaf2"
];

for (let i = 0; i < 35; i++) {

  const piece = document.createElement("i");

  piece.className = "confetti";

  piece.style.setProperty(
    "--left",
    Math.random() * 100 + "%"
  );

  piece.style.setProperty(
    "--piece",
    colors[i % colors.length]
  );

  piece.style.setProperty(
    "--duration",
    (7 + Math.random() * 8) + "s"
  );

  piece.style.setProperty(
    "--delay",
    (-Math.random() * 12) + "s"
  );

  confetti.appendChild(piece);

}
