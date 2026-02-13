const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const playground = document.getElementById("playground");

function moveNoButton() {
  const pad = 10;

  const maxX = playground.clientWidth - noBtn.offsetWidth - pad;
  const maxY = playground.clientHeight - noBtn.offsetHeight - pad;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseover", moveNoButton);

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});
