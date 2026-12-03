function animarContador() {
  const elemento = document.getElementById("contadorPacientes");
  if (!elemento) return;

  const valorFinal = 10000;
  const duracao = 1500;
  const inicio = performance.now();

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const valorAtual = Math.floor(progresso * valorFinal);
    elemento.textContent = valorAtual.toLocaleString("pt-BR");
    if (progresso < 1) {
      requestAnimationFrame(passo);
    }
  }
  requestAnimationFrame(passo);
}

function revelarCartoes() {
  const cartoes = document.querySelectorAll(".cartao-servico");

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada, indice) {
      if (entrada.isIntersecting) {
        setTimeout(function () {
          entrada.target.classList.add("cartao-servico--visivel");
        }, indice * 150);
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.2 });

  cartoes.forEach(function (cartao) {
    observador.observe(cartao);
  });
}

function tratarImagemHero() {
  const foto = document.querySelector(".hero__imagem > img");
  if (!foto) return;
  foto.addEventListener("error", function () {
    foto.style.visibility = "hidden";
  });
  if (foto.complete && foto.naturalWidth === 0) {
    foto.style.visibility = "hidden";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  tratarImagemHero();
  animarContador();
  revelarCartoes();
});
