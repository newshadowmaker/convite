// 1. Guardamos o link em uma constante para não ter que repetir esse texto gigante
const GIF_ACEITO_URL = "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExemVvNmhsang0dnU3cXloNDNhZnZpY2N4cXI5cjM2ZG45ZXB3eTc5diZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/dnEdk09qJftEJv8YMC/giphy.webp";

// 2. Pré-carrega a imagem na memória assim que o script roda
const preloadGif = new Image();
preloadGif.src = GIF_ACEITO_URL;

const card = document.getElementById("card");
const btnYes = document.getElementById("yes");
const btnNo = document.getElementById("no");
const question = document.getElementById("question");
const answer = document.getElementById("answer");

btnYes.addEventListener("click", function () {
  // 3. Usamos a constante da URL aqui
  card.style.backgroundImage = `linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.75)), url('${GIF_ACEITO_URL}')`;
  question.style.display = "none";
  answer.style.display = "block";
  btnNo.style.display = "none";
});

function moveButton() {
  const btnRect = btnNo.getBoundingClientRect();

  const maxMoveX = 180;
  const maxMoveY = 180;

  let randomX = (Math.random() - 0.5) * maxMoveX * 2;
  let randomY = (Math.random() - 0.5) * maxMoveY * 2;

  const nextLeft = btnRect.left + randomX;
  const nextTop = btnRect.top + randomY;
  const padding = 30;

  if (nextLeft < padding) randomX += padding - nextLeft;
  if (nextLeft + btnRect.width > window.innerWidth - padding) {
    randomX -= (nextLeft + btnRect.width) - (window.innerWidth - padding);
  }

  if (nextTop < padding) randomY += padding - nextTop;
  if (nextTop + btnRect.height > window.innerHeight - padding) {
    randomY -= (nextTop + btnRect.height) - (window.innerHeight - padding);
  }

  btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

btnNo.addEventListener("mouseover", moveButton);
btnNo.addEventListener("touchstart", function (e) {
  e.preventDefault();
  moveButton();
});