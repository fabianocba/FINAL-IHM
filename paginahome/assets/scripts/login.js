const formLogin = document.getElementById("formLogin");
const inputEmail = document.getElementById("loginEmail");
const inputSenha = document.getElementById("loginSenha");
const btnVerSenha = document.getElementById("btnVerSenha");
const btnEntrar = document.getElementById("btnEntrar");

btnVerSenha.addEventListener("click", function () {
  const icone = btnVerSenha.querySelector("img");
  if (inputSenha.type === "password") {
    inputSenha.type = "text";
    icone.src = "../assets/images/icons/olho-fechado.svg";
    btnVerSenha.setAttribute("aria-label", "Ocultar senha");
  } else {
    inputSenha.type = "password";
    icone.src = "../assets/images/icons/olho.svg";
    btnVerSenha.setAttribute("aria-label", "Mostrar senha");
  }
});

function validarEmail() {
  const email = inputEmail.value.trim();
  if (email === "") {
    mostrarErro("loginEmail", "Informe seu e-mail.");
    return false;
  }
  if (!emailValido(email)) {
    mostrarErro("loginEmail", "E-mail inválido. Ex.: nome@email.com");
    return false;
  }
  marcarOk("loginEmail");
  return true;
}

function validarSenha() {
  const senha = inputSenha.value;
  if (senha === "") {
    mostrarErro("loginSenha", "Informe sua senha.");
    return false;
  }
  if (senha.length < 6) {
    mostrarErro("loginSenha", "A senha deve ter no mínimo 6 caracteres.");
    return false;
  }
  marcarOk("loginSenha");
  return true;
}

inputEmail.addEventListener("blur", validarEmail);
inputSenha.addEventListener("blur", validarSenha);

formLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const emailOk = validarEmail();
  const senhaOk = validarSenha();
  if (!emailOk || !senhaOk) {
    mostrarAviso("Corrija os campos destacados.", "erro");
    return;
  }

  const usuarios = lerLista(CHAVE_USUARIOS);
  const email = inputEmail.value.trim().toLowerCase();
  const usuario = usuarios.find(function (u) {
    return u.email === email;
  });

  if (!usuario) {
    mostrarErro("loginEmail", "Conta não encontrada. Cadastre-se.");
    return;
  }
  if (usuario.senha !== inputSenha.value) {
    mostrarErro("loginSenha", "Senha incorreta.");
    return;
  }

  const logado = { nome: usuario.nome, email: usuario.email, telefone: usuario.telefone };
  localStorage.setItem(CHAVE_LOGADO, JSON.stringify(logado));

  btnEntrar.textContent = "Entrando...";
  btnEntrar.classList.add("btn--carregando");
  mostrarAviso("Bem-vindo(a), " + usuario.nome.split(" ")[0] + "!", "sucesso");

  setTimeout(function () {
    window.location.href = "agendamento.html";
  }, 1200);
});

document.getElementById("linkEsqueci").addEventListener("click", function (evento) {
  evento.preventDefault();
  if (!validarEmail()) {
    mostrarAviso("Digite seu e-mail para recuperar a senha.", "erro");
    return;
  }
  mostrarAviso("Enviamos um link de recuperação para " + inputEmail.value.trim() + ".");
});

document.getElementById("btnWhatsapp").addEventListener("click", function () {
  mostrarAviso("Login por WhatsApp estará disponível em breve.");
});

const parametros = new URLSearchParams(window.location.search);
if (parametros.get("cadastro") === "ok") {
  mostrarAviso("Conta criada com sucesso! Faça seu login.", "sucesso");
  inputEmail.value = parametros.get("email") || "";
}
