const CHAVE_USUARIOS = "csm_usuarios";
const CHAVE_LOGADO = "csm_usuarioLogado";
const CHAVE_AGENDAMENTOS = "csm_agendamentos";

function lerLista(chave) {
  const dados = localStorage.getItem(chave);
  return dados ? JSON.parse(dados) : [];
}

function salvarLista(chave, lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

function obterUsuarioLogado() {
  const dados = localStorage.getItem(CHAVE_LOGADO);
  return dados ? JSON.parse(dados) : null;
}

function sairDaConta() {
  localStorage.removeItem(CHAVE_LOGADO);
}

function emailValido(email) {
  const regra = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regra.test(email);
}

function telefoneValido(telefone) {
  const numeros = telefone.replace(/\D/g, "");
  return numeros.length >= 10 && numeros.length <= 11;
}

function aplicarMascaraTelefone(input) {
  input.addEventListener("input", function () {
    let v = input.value.replace(/\D/g, "").slice(0, 11);
    if (v.length > 6) {
      v = "(" + v.slice(0, 2) + ") " + v.slice(2, v.length - 4) + "-" + v.slice(-4);
    } else if (v.length > 2) {
      v = "(" + v.slice(0, 2) + ") " + v.slice(2);
    } else if (v.length > 0) {
      v = "(" + v;
    }
    input.value = v;
  });
}

function mostrarErro(idCampo, mensagem) {
  const campo = document.getElementById(idCampo).closest(".campo");
  campo.classList.remove("campo--ok");
  campo.classList.add("campo--erro");
  campo.querySelector(".campo__erro").textContent = mensagem;
}

function marcarOk(idCampo) {
  const campo = document.getElementById(idCampo).closest(".campo");
  campo.classList.remove("campo--erro");
  campo.classList.add("campo--ok");
}

function mostrarAviso(mensagem, tipo) {
  let aviso = document.querySelector(".aviso");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.className = "aviso";
    document.body.appendChild(aviso);
  }
  aviso.textContent = mensagem;
  aviso.className = "aviso aviso--visivel";
  if (tipo) {
    aviso.classList.add("aviso--" + tipo);
  }
  clearTimeout(aviso.temporizador);
  aviso.temporizador = setTimeout(function () {
    aviso.classList.remove("aviso--visivel");
  }, 3500);
}

function iniciarMenu() {
  const botao = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (!botao || !menu) return;

  botao.addEventListener("click", function () {
    menu.classList.toggle("menu--aberto");
    const aberto = menu.classList.contains("menu--aberto");
    botao.setAttribute("aria-expanded", aberto);
  });
}

function atualizarBotaoConta() {
  const botaoConta = document.getElementById("btnConta");
  if (!botaoConta) return;

  const usuario = obterUsuarioLogado();
  if (!usuario) return;

  const primeiroNome = usuario.nome.split(" ")[0];
  const pasta = botaoConta.dataset.pasta || "";
  botaoConta.textContent = "Olá, " + primeiroNome;
  botaoConta.href = pasta + "meus-agendamentos.html";

  const botaoSair = document.createElement("button");
  botaoSair.className = "menu__sair";
  botaoSair.textContent = "Sair";
  botaoSair.addEventListener("click", function () {
    sairDaConta();
    window.location.reload();
  });
  botaoConta.after(botaoSair);
}

function iniciarNewsletter() {
  const form = document.getElementById("formNewsletter");
  if (!form) return;

  const input = document.getElementById("emailNewsletter");
  const mensagem = document.getElementById("msgNewsletter");

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const email = input.value.trim();

    if (!emailValido(email)) {
      mensagem.textContent = "Digite um e-mail válido.";
      mensagem.style.color = "#ffb4ab";
      return;
    }
    mensagem.textContent = "Inscrição realizada! Obrigado.";
    mensagem.style.color = "#9ff0d4";
    input.value = "";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  iniciarMenu();
  atualizarBotaoConta();
  iniciarNewsletter();

  const ano = document.getElementById("anoAtual");
  if (ano) ano.textContent = new Date().getFullYear();
});
