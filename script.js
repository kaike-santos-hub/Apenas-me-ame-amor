const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  const canvas = card.querySelector("canvas");
  const img = card.querySelector("img");
  const ctx = canvas.getContext("2d");

  let revelado = false;

  function iniciarCanvas() {
    canvas.width = img.clientWidth;
    canvas.height = img.clientHeight;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#32003f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (img.complete) {
    iniciarCanvas();
  } else {
    img.onload = iniciarCanvas;
  }

  let desenhando = false;

  canvas.addEventListener("mousedown", () => desenhando = true);
  canvas.addEventListener("mouseup", () => desenhando = false);
  canvas.addEventListener("mouseleave", () => desenhando = false);

  canvas.addEventListener("mousemove", (e) => {
    if (!desenhando || revelado) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(e.offsetX, e.offsetY, 30, 0, Math.PI * 2);
    ctx.fill();

    verificarRevelacao();
  });

  function verificarRevelacao() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentes = 0;

    for (let i = 3; i < pixels.data.length; i += 4) {
      if (pixels.data[i] === 0) transparentes++;
    }

    const porcentagem = transparentes / (pixels.data.length / 4);

    if (porcentagem > 0.7) {
      revelado = true;
      canvas.style.display = "none";
    }
  }

  card.addEventListener("click", () => {
    if (revelado) {
      card.classList.toggle("flip");
    }
  });
});
const musica = document.getElementById("musica");
const musicButton = document.getElementById("musicButton");

let tocando = false;

musicButton.addEventListener("click", () => {

    if(tocando){
        musica.pause();
        musicButton.textContent = "🎵";
    }else{
        musica.play();
        musicButton.textContent = "🔊";
    }

    tocando = !tocando;
});
const heartsContainer = document.querySelector(".hearts");

function criarCoracao(){

    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (Math.random()*20+10)+"px";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(criarCoracao,700);