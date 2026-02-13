console.log("yes.js loaded ✅");

const rain = document.getElementById("rain");
if (!rain) console.error("❌ #rain not found");

const kirbies = ["kirby1.png", "kirby2.png"];
const flowers = ["🌸","🌺","🌷","🌼","💐"];

function rand(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function spawnKirby(){
  const img = document.createElement("img");
  img.src = kirbies[Math.floor(Math.random() * kirbies.length)];
  img.className = "fall";

  img.style.left = rand(0, 100) + "vw";
  img.style.width = rand(50, 90) + "px";
  img.style.opacity = "0.95";

  const duration = rand(7, 13);
  img.style.animationDuration = duration + "s";
  img.style.setProperty("--rot", rand(180, 720) + "deg");

  rain.appendChild(img);
  setTimeout(() => img.remove(), duration * 1000 + 200);
}

function spawnFlower(){
  const f = document.createElement("div");
  f.className = "fall";
  f.textContent = flowers[Math.floor(Math.random() * flowers.length)];

  f.style.left = rand(0, 100) + "vw";
  f.style.fontSize = rand(22, 40) + "px";
  f.style.opacity = "0.95";

  const duration = rand(5, 10);
  f.style.animationDuration = duration + "s";
  f.style.setProperty("--rot", rand(180, 720) + "deg");

  rain.appendChild(f);
  setTimeout(() => f.remove(), duration * 1000 + 200);
}

// Start spawning
setInterval(spawnKirby, 450)
