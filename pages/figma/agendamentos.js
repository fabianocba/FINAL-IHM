
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formAgendamento");
    const listaConsultas = document.querySelector(".lista-consultas");

    const CHAVE_STORAGE = "consultasSalvas";

    // Recupera os agendamentos salvos
    function carregarConsultas() {
        try {
            return JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
        } catch {
            return [];
        }
    }

    let consultas = carregarConsultas();

    // Salva os agendamentos no navegador
    function salvarConsultas() {
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(consultas));
    }

    // Formata a data para o padrão brasileiro
    function formatarData(data) {
        const partes = data.split("-");
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    // Cria o card de uma consulta
    function criarCard(consulta) {
        const card = document.createElement("article");
        card.className = "card-consulta";
        card.dataset.id = consulta.id;

        card.innerHTML = `
            <div class="consulta-topo">
                <span class="status-pendente">Aguardando confirmação</span>
                <span class="consulta-codigo">#${consulta.id}</span>
            </div>

            <div class="consulta-info">
                <div class="consulta-icone" aria-hidden="true">✚</div>
                <div>
                    <h3>Consulta ${consulta.especialidade}</h3>
                    <p>${consulta.profissional}</p>
                </div>
            </div>

            <div class="consulta-detalhes">
                <div>
                    <span>Data</span>
                    <strong>${formatarData(consulta.data)}</strong>
                </div>

                <div>
                    <span>Horário</span>
                    <strong>${consulta.horario}</strong>
                </div>

                <div>
                    <span>Modalidade</span>
                    <strong>${consulta.modalidade}</strong>
                </div>
            </div>

            <div class="consulta-rodape">
                <a href="../pagamento.html" class="link-detalhes">
                    Realizar pagamento →
                </a>

                <button type="button" class="botao-cancelar">
                    Cancelar consulta
                </button>
            </div>
        `;

        // Preenche os textos com os dados da consulta
        card.querySelector("h3").textContent =
            `Consulta ${consulta.especialidade}`;

        card.querySelector("p").textContent = consulta.profissional;

        return card;
    }

    // Exibe os agendamentos que estavam salvos
    function exibirConsultasSalvas() {
        consultas.forEach((consulta) => {
            listaConsultas.appendChild(criarCard(consulta));
        });
    }

    if (listaConsultas) {
        exibirConsultasSalvas();
    }

    // Impede selecionar uma data anterior ao dia atual
    const campoData = document.getElementById("data");

    if (campoData) {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, "0");
        const dia = String(hoje.getDate()).padStart(2, "0");

        campoData.min = `${ano}-${mes}-${dia}`;
    }

    // Cadastra um novo agendamento
    if (form && listaConsultas) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            const especialidade =
                document.getElementById("especialidade").value;

            const profissional =
                document.getElementById("profissional").value;

            const data =
                document.getElementById("data").value;

            const horario =
                document.getElementById("horario").value;

            const modalidade =
                document.getElementById("modalidade").value;

            if (!especialidade || !profissional || !data ||
                !horario || !modalidade) {
                alert("Preencha todos os campos.");
                return;
            }

            const novaConsulta = {
                id: `CS${Date.now()}`,
                especialidade,
                profissional,
                data,
                horario,
                modalidade
            };

            consultas.push(novaConsulta);
            salvarConsultas();

            const novoCard = criarCard(novaConsulta);
            listaConsultas.appendChild(novoCard);

            form.reset();

            alert("Agendamento solicitado com sucesso!");

            novoCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }

    // Cancela uma consulta
    if (listaConsultas) {
        listaConsultas.addEventListener("click", (event) => {
            const botao = event.target.closest(".botao-cancelar");

            if (!botao) return;

            const confirmar = confirm(
                "Tem certeza que deseja cancelar esta consulta?"
            );

            if (!confirmar) return;

            const card = botao.closest(".card-consulta");
            const id = card.dataset.id;

            // Atualiza o armazenamento se for uma consulta cadastrada
            if (id) {
                consultas = consultas.filter(
                    (consulta) => consulta.id !== id
                );

                salvarConsultas();
            }

            card.remove();

            alert("Consulta cancelada com sucesso!");
        });
    }
});
