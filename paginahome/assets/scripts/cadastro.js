const formCadastro = document.getElementById("formCadastro");
const inputNome = document.getElementById("cadNome");
const inputEmail = document.getElementById("cadEmail");
const inputSenha = document.getElementById("cadSenha");
const inputConfirmar = document.getElementById("cadConfirmar");
const inputTelefone = document.getElementById("cadTelefone");
const barraForca = document.getElementById("barraForca");
const textoForca = document.getElementById("textoForca");

aplicarMascaraTelefone(inputTelefone);

function calcularForca(senha) {
  let pontos = 0;
  if (senha.length >= 6) pontos++;
  if (senha.length >= 10) pontos++;
  if (/[A-Z]/.test(senha) && /[a-z]/.test(senha)) pontos++;
  if (/\d/.test(senha)) pontos++;
  if (/[^A-Za-z0-9]/.test(senha)) pontos++;
  return pontos;
}

inputSenha.addEventListener("input", function () {
  const pontos = calcularForca(inputSenha.value);
  barraForca.className = "forca-senha__barra";

  if (inputSenha.value === "") {
    textoForca.textContent = "";
  } else if (pontos <= 2) {
    barraForca.classList.add("forca-senha__barra--fraca");
    textoForca.textContent = "Senha fraca";
  } else if (pontos <= 3) {
    barraForca.classList.add("forca-senha__barra--media");
    textoForca.textContent = "Senha média";
  } else {
    barraForca.classList.add("forca-senha__barra--forte");
    textoForca.textContent = "Senha forte";
  }
});

function validarNome() {
  const nome = inputNome.value.trim();
  if (nome.split(" ").filter(Boolean).length < 2) {
    mostrarErro("cadNome", "Digite nome e sobrenome.");
    return false;
  }
  marcarOk("cadNome");
  return true;
}

function validarEmail() {
  const email = inputEmail.value.trim().toLowerCase();
  if (!emailValido(email)) {
    mostrarErro("cadEmail", "Digite um e-mail válido.");
    return false;
  }
  const jaExiste = lerLista(CHAVE_USUARIOS).some(function (u) {
    return u.email === email;
  });
  if (jaExiste) {
    mostrarErro("cadEmail", "Este e-mail já está cadastrado.");
    return false;
  }
  marcarOk("cadEmail");
  return true;
}

function validarSenha() {
  if (inputSenha.value.length < 6) {
    mostrarErro("cadSenha", "A senha deve ter no mínimo 6 caracteres.");
    return false;
  }
  marcarOk("cadSenha");
  return true;
}

function validarConfirmacao() {
  if (inputConfirmar.value === "" || inputConfirmar.value !== inputSenha.value) {
    mostrarErro("cadConfirmar", "As senhas não conferem.");
    return false;
  }
  marcarOk("cadConfirmar");
  return true;
}

function validarTelefone() {
  if (!telefoneValido(inputTelefone.value)) {
    mostrarErro("cadTelefone", "Telefone inválido. Ex.: (77) 99999-9999");
    return false;
  }
  marcarOk("cadTelefone");
  return true;
}

inputNome.addEventListener("blur", validarNome);
inputEmail.addEventListener("blur", validarEmail);
inputSenha.addEventListener("blur", validarSenha);
inputConfirmar.addEventListener("blur", validarConfirmacao);
inputTelefone.addEventListener("blur", validarTelefone);

formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const resultados = [
    validarNome(),
    validarEmail(),
    validarSenha(),
    validarConfirmacao(),
    validarTelefone()
  ];

  if (resultados.includes(false)) {
    mostrarAviso("Verifique os campos destacados.", "erro");
    return;
  }

  const usuarios = lerLista(CHAVE_USUARIOS);
  const novoUsuario = {
    nome: inputNome.value.trim(),
    email: inputEmail.value.trim().toLowerCase(),
    senha: inputSenha.value,
    telefone: inputTelefone.value
  };
  usuarios.push(novoUsuario);
  salvarLista(CHAVE_USUARIOS, usuarios);

  mostrarAviso("Conta criada! Redirecionando...", "sucesso");
  setTimeout(function () {
    window.location.href = "login.html?cadastro=ok&email=" + encodeURIComponent(novoUsuario.email);
  }, 1200);
});
