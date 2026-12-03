document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  const form = $("formAgendamento");
  const selEsp = $("agEspecialidade");
  const selProf = $("agProfissional");
  const selData = $("agData");
  const listaHorarios = $("listaHorarios");
  const inputHorario = $("agHorario");
  const inputNome = $("agNome");
  const inputEmail = $("agEmail");
  const inputTelefone = $("agTelefone");

  // especialidades
  const especialidades = {
    "Cardiologista": { valor: 250, profissionais: ["Dr. Carlos Menezes", "Dra. Paula Rocha"] },
    "Clínico Geral": { valor: 150, profissionais: ["Dr. André Silva", "Dra. Luana Prado"] },
    "Dermatologia": { valor: 220, profissionais: ["Dra. Camila Torres"] },
    "Pediatria": { valor: 200, profissionais: ["Dra. Daniela Costa", "Dra. Janiele Magalhães", "Dra. Fernanda Couto"] },
    "Ortopedia": { valor: 230, profissionais: ["Dr. Ricardo Lima"] },
    "Neurologia": { valor: 280, profissionais: ["Dra. Beatriz Nunes"] }
  };

  const horarios = ["08:00", "09:00", "10:00", "11:00", "14:00", "14:30", "15:30", "16:30"];

  // -data

  const br = iso => iso.split("-").reverse().join("/");
  const iso = d =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function diasUteis(qtd) {
    const datas = [];
    const d = new Date();
    while (datas.length < qtd) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) datas.push(iso(d));
    }
    return datas;
  }

  function preencher(select, texto, opcoes = [], rotulo = x => x) {
    select.innerHTML = `<option value="">${texto}</option>`;
    opcoes.forEach(o => select.add(new Option(rotulo(o), o)));
  }

  function confirmados() {
    try {
      const dados = JSON.parse(localStorage.getItem("agendamentos"));
      return Array.isArray(dados) ? dados : [];
    } catch {
      return [];
    }
  }

  const ocupados = () =>
    confirmados()
      .filter(a => a.profissional === selProf.value && a.dataISO === selData.value)
      .map(a => a.horario);

  // horários

  function mostrarHorarios() {
    inputHorario.value = "";

    if (!selProf.value || !selData.value) {
      listaHorarios.innerHTML =
        '<span class="horarios__vazio">Selecione o profissional e a data para ver os horários.</span>';
      return;
    }

    const indisponiveis = ocupados();
    listaHorarios.innerHTML = "";

    horarios.forEach(h => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = h;
      botao.className = "horarios__botao";

      if (indisponiveis.includes(h)) {
        botao.disabled = true; // estilizado por .horarios__botao:disabled
      } else {
        botao.addEventListener("click", () => {
          listaHorarios.querySelectorAll(".horarios__botao")
            .forEach(b => b.classList.remove("horarios__botao--selecionado"));
          botao.classList.add("horarios__botao--selecionado");
          inputHorario.value = h;
        });
      }

      listaHorarios.appendChild(botao);
    });
  }

  // inicio
  preencher(selEsp, "Selecione a especialidade", Object.keys(especialidades));
  preencher(selProf, "Selecione o profissional");
  preencher(selData, "Selecione a data da consulta");
  selProf.disabled = true;
  selData.disabled = true;

  selEsp.addEventListener("change", () => {
    const profissionais = selEsp.value ? especialidades[selEsp.value].profissionais : [];
    preencher(selProf, "Selecione o profissional", profissionais);
    preencher(selData, "Selecione a data da consulta");
    selProf.disabled = !profissionais.length;
    selData.disabled = true;
    mostrarHorarios();
  });

  selProf.addEventListener("change", () => {
    preencher(selData, "Selecione a data da consulta", selProf.value ? diasUteis(10) : [], br);
    selData.disabled = !selProf.value;
    mostrarHorarios();
  });

  selData.addEventListener("change", mostrarHorarios);

  // envio

  form.addEventListener("submit", event => {
    event.preventDefault();

    const validacoes = [
      [inputNome, !inputNome.value.trim(), "Informe seu nome."],
      [inputEmail, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEmail.value.trim()), "Informe um e-mail válido."],
      [inputTelefone, !inputTelefone.value.trim(), "Informe seu telefone."],
      [selEsp, !selEsp.value, "Selecione uma especialidade."],
      [selProf, !selProf.value, "Selecione um profissional."],
      [selData, !selData.value, "Selecione uma data."],
      [inputHorario, !inputHorario.value, "Selecione um horário."]
    ];

    const erro = validacoes.find(v => v[1]);
    if (erro) {
      alert(erro[2]);
      erro[0].focus();
      return;
    }

    if (ocupados().includes(inputHorario.value)) {
      alert("Esse horário já foi reservado. Escolha outro.");
      mostrarHorarios();
      return;
    }

    const agendamento = {
      id: Date.now(),
      especialidade: selEsp.value,
      profissional: selProf.value,
      data: br(selData.value),   // exibido no pagamento.js
      dataISO: selData.value,    // usado para checar conflitos
      horario: inputHorario.value,
      valor: especialidades[selEsp.value].valor,
      paciente: inputNome.value.trim(),
      email: inputEmail.value.trim().toLowerCase(),
      telefone: inputTelefone.value.trim(),
      local: "Clínica Saúde + Rua Esperança Nº 127 / Bairro Bela Vista, Guanambi - BA"
    };

    localStorage.setItem("agendamento", JSON.stringify(agendamento));

    window.location.href = "pagamento.html?novo=" + agendamento.id;
  });
});