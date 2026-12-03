const ESPECIALIDADES = {
  "Cardiologista": ["Dr. Carlos Menezes", "Dra. Paula Rocha"],
  "Clínico Geral": ["Dr. André Silva", "Dra. Luana Prado"],
  "Dermatologia": ["Dra. Camila Torres"],
  "Pediatria": ["Dra. Daniela Costa", "Dra. Janiele Magalhães", "Dra. Fernanda Couto"],
  "Ortopedia": ["Dr. Ricardo Lima"],
  "Neurologia": ["Dra. Beatriz Nunes"]
};

const HORARIOS = ["08:00", "09:00", "10:00", "11:00", "14:00", "14:30", "15:30", "16:30"];

const form = document.getElementById("formAgendamento");
const selEspecialidade = document.getElementById("agEspecialidade");
const selProfissional = document.getElementById("agProfissional");
const selData = document.getElementById("agData");
const listaHorarios = document.getElementById("listaHorarios");
const inputHorario = document.getElementById("agHorario");
const inputNome = document.getElementById("agNome");
const inputEmail = document.getElementById("agEmail");
const inputTelefone = document.getElementById("agTelefone");

function preencherSelect(select, opcoes, textoPadrao) {
  select.innerHTML = '<option value="">' + textoPadrao + "</option>";
  opcoes.forEach(function (opcao) {
    const item = document.createElement("option");
    item.value = opcao.valor;
    item.textContent = opcao.texto;
    select.appendChild(item);
  });
}

function proximosDiasUteis(quantidade) {
  const dias = [];
  const data = new Date();
  while (dias.length < quantidade) {
    data.setDate(data.getDate() + 1);
    const diaSemana = data.getDay();
    if (diaSemana !== 0 && diaSemana !== 6) {
      dias.push(new Date(data));
    }
  }
  return dias;
}

function formatarData(data) {
  return data.toLocaleDateString("pt-BR");
}

function nomeDiaSemana(data) {
  const nome = data.toLocaleDateString("pt-BR", { weekday: "long" });
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

function carregarEspecialidades() {
  const opcoes = Object.keys(ESPECIALIDADES).map(function (nome) {
    return { valor: nome, texto: nome };
  });
  preencherSelect(selEspecialidade, opcoes, "Selecione a especialidade");
}

function limparHorarios(mensagem) {
  inputHorario.value = "";
  listaHorarios.innerHTML = '<p class="horarios__vazio">' + mensagem + "</p>";
}

selEspecialidade.addEventListener("change", function () {
  const lista = ESPECIALIDADES[selEspecialidade.value] || [];
  const opcoes = lista.map(function (nome) {
    return { valor: nome, texto: nome };
  });
  preencherSelect(selProfissional, opcoes, "Selecione o profissional");
  selProfissional.disabled = lista.length === 0;

  preencherSelect(selData, [], "Selecione a data da consulta");
  selData.disabled = true;
  limparHorarios("Selecione o profissional e a data para ver os horários.");

  if (selEspecialidade.value) marcarOk("agEspecialidade");
});

selProfissional.addEventListener("change", function () {
  const opcoes = proximosDiasUteis(10).map(function (data) {
    return { valor: formatarData(data), texto: formatarData(data) + " — " + nomeDiaSemana(data) };
  });
  preencherSelect(selData, opcoes, "Selecione a data da consulta");
  selData.disabled = !selProfissional.value;
  limparHorarios("Selecione a data para ver os horários.");

  if (selProfissional.value) marcarOk("agProfissional");
});

selData.addEventListener("change", function () {
  if (!selData.value) {
    limparHorarios("Selecione a data para ver os horários.");
    return;
  }
  marcarOk("agData");
  montarHorarios();
});

function montarHorarios() {
  const ocupados = lerLista(CHAVE_AGENDAMENTOS)
    .filter(function (a) {
      return a.profissional === selProfissional.value && a.data === selData.value;
    })
    .map(function (a) {
      return a.horario;
    });

  listaHorarios.innerHTML = "";
  inputHorario.value = "";

  HORARIOS.forEach(function (hora) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "horarios__botao";
    botao.textContent = hora;

    if (ocupados.includes(hora)) {
      botao.disabled = true;
      botao.title = "Horário indisponível";
    }

    botao.addEventListener("click", function () {
      listaHorarios.querySelectorAll(".horarios__botao").forEach(function (b) {
        b.classList.remove("horarios__botao--selecionado");
      });
      botao.classList.add("horarios__botao--selecionado");
      inputHorario.value = hora;
      marcarOk("agHorario");
    });

    listaHorarios.appendChild(botao);
  });
}

function preencherDadosPaciente() {
  const usuario = obterUsuarioLogado();
  if (usuario) {
    inputNome.value = usuario.nome;
    inputEmail.value = usuario.email;
    inputTelefone.value = usuario.telefone;
  }
  aplicarMascaraTelefone(inputTelefone);
}

function validarFormulario() {
  let valido = true;

  if (!selEspecialidade.value) {
    mostrarErro("agEspecialidade", "Selecione uma especialidade.");
    valido = false;
  }
  if (!selProfissional.value) {
    mostrarErro("agProfissional", "Selecione um profissional.");
    valido = false;
  }
  if (!selData.value) {
    mostrarErro("agData", "Selecione a data da consulta.");
    valido = false;
  }
  if (!inputHorario.value) {
    mostrarErro("agHorario", "Escolha um horário disponível.");
    valido = false;
  }
  if (inputNome.value.trim().length < 3) {
    mostrarErro("agNome", "Informe seu nome completo.");
    valido = false;
  } else {
    marcarOk("agNome");
  }
  if (!emailValido(inputEmail.value.trim())) {
    mostrarErro("agEmail", "Informe um e-mail válido.");
    valido = false;
  } else {
    marcarOk("agEmail");
  }
  if (!telefoneValido(inputTelefone.value)) {
    mostrarErro("agTelefone", "Telefone inválido. Ex.: (77) 99999-9999");
    valido = false;
  } else {
    marcarOk("agTelefone");
  }
  return valido;
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (!validarFormulario()) {
    mostrarAviso("Preencha todas as etapas do agendamento.", "erro");
    const primeiroErro = document.querySelector(".campo--erro");
    if (primeiroErro) primeiroErro.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const agendamento = {
    id: Date.now(),
    especialidade: selEspecialidade.value,
    profissional: selProfissional.value,
    data: selData.value,
    horario: inputHorario.value,
    paciente: inputNome.value.trim(),
    email: inputEmail.value.trim().toLowerCase(),
    telefone: inputTelefone.value,
    local: "Clínica Saúde + Rua Esperança Nº 127 / Bairro Bela Vista, Guanambi - BA"
  };

  const agendamentos = lerLista(CHAVE_AGENDAMENTOS);
  agendamentos.push(agendamento);
  salvarLista(CHAVE_AGENDAMENTOS, agendamentos);

  window.location.href = "meus-agendamentos.html?novo=" + agendamento.id;
});

carregarEspecialidades();
preencherDadosPaciente();
