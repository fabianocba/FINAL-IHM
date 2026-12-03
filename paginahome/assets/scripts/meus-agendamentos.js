const titulo = document.getElementById("tituloPagina");
const secaoConfirmacao = document.getElementById("secaoConfirmacao");
const secaoLista = document.getElementById("secaoLista");
const cartaoConfirmacao = document.getElementById("cartaoConfirmacao");
const listaConsultas = document.getElementById("listaConsultas");
const mensagemVazia = document.getElementById("mensagemVazia");

function criarCartao(consulta, comBotaoCancelar) {
  const cartao = document.createElement("article");
  cartao.className = "cartao-consulta";
  cartao.dataset.id = consulta.id;

  const linhas = [
    ["usuario.svg", "Profissional", consulta.profissional + " (" + consulta.especialidade + ")"],
    ["calendario.svg", "Data", consulta.data],
    ["relogio.svg", "Horário", consulta.horario],
    ["local.svg", "Local", consulta.local]
  ];

  linhas.forEach(function (linha) {
    const item = document.createElement("div");
    item.className = "cartao-consulta__item";

    const icone = document.createElement("img");
    icone.src = "../assets/images/icons/" + linha[0];
    icone.alt = "";

    const texto = document.createElement("span");
    const rotulo = document.createElement("strong");
    rotulo.textContent = linha[1] + ":";
    texto.append(rotulo, " " + linha[2]);

    item.append(icone, texto);
    cartao.appendChild(item);
  });

  if (comBotaoCancelar) {
    const acoes = document.createElement("div");
    acoes.className = "cartao-consulta__acoes";

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "cartao-consulta__cancelar";
    botao.textContent = "Cancelar consulta";
    botao.addEventListener("click", function () {
      cancelarConsulta(consulta.id, cartao, botao);
    });

    acoes.appendChild(botao);
    cartao.appendChild(acoes);
  }
  return cartao;
}

function mostrarConfirmacao(idNovo) {
  const consulta = lerLista(CHAVE_AGENDAMENTOS).find(function (a) {
    return String(a.id) === idNovo;
  });

  if (!consulta) {
    mostrarLista();
    return;
  }

  titulo.textContent = "Agendamento confirmado!";
  document.title = "Agendamento confirmado | Clínica Saúde +";
  cartaoConfirmacao.appendChild(criarCartao(consulta, false));
  secaoConfirmacao.hidden = false;
}

function mostrarLista() {
  titulo.textContent = "Meus Agendamentos";
  secaoLista.hidden = false;
  listaConsultas.innerHTML = "";

  const usuario = obterUsuarioLogado();
  let consultas = lerLista(CHAVE_AGENDAMENTOS);

  if (usuario) {
    consultas = consultas.filter(function (c) {
      return c.email === usuario.email;
    });
  }

  if (consultas.length === 0) {
    mensagemVazia.hidden = false;
    return;
  }

  consultas.forEach(function (consulta) {
    listaConsultas.appendChild(criarCartao(consulta, true));
  });
}

function cancelarConsulta(id, cartao, botao) {

  if (!botao.classList.contains("cartao-consulta__cancelar--confirmar")) {
    botao.classList.add("cartao-consulta__cancelar--confirmar");
    botao.textContent = "Clique de novo para confirmar";
    setTimeout(function () {
      botao.classList.remove("cartao-consulta__cancelar--confirmar");
      botao.textContent = "Cancelar consulta";
    }, 3000);
    return;
  }

  const restantes = lerLista(CHAVE_AGENDAMENTOS).filter(function (a) {
    return a.id !== id;
  });
  salvarLista(CHAVE_AGENDAMENTOS, restantes);

  cartao.classList.add("cartao-consulta--saindo");
  setTimeout(function () {
    cartao.remove();
    if (listaConsultas.children.length === 0) {
      mensagemVazia.hidden = false;
    }
  }, 400);
  mostrarAviso("Consulta cancelada.", "sucesso");
}

const idNovo = new URLSearchParams(window.location.search).get("novo");
if (idNovo) {
  mostrarConfirmacao(idNovo);
} else {
  mostrarLista();
}
