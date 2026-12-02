document.addEventListener("DOMContentLoaded", function () {
    const especialidade = document.getElementById("especialidade-pay");
    const profissional = document.getElementById("profissional-pay");
    const dataConsulta = document.getElementById("data-consulta-pay");
    const horario = document.getElementById("horario-pay");
    const valorTotal = document.getElementById("valor-total");
    const detalhes = document.getElementById("detalhes-pagamento");
    const btnConfirmar = document.getElementById("btn-confirmar");

    // pix

    const chavePix = "82de5a4d-95f4-45af-9ef6-59803bb7d1c5";

    // qr code

    const imagemQrCode = "../assets/images/qrcode-pix.jpeg";

    // dados do agendamento

    let agendamento = {};

    try {
        agendamento = JSON.parse(
            localStorage.getItem("agendamento")
        ) || {};
    } catch (erro) {
        console.error("Erro ao recuperar agendamento:", erro);
    }

    // Mostrar dados da consulta

    especialidade.textContent =
        agendamento.especialidade || "Não informado";

    profissional.textContent =
        agendamento.profissional || "Não informado";

    dataConsulta.textContent =
        agendamento.data || "Não informada";

    horario.textContent =
        agendamento.horario || "Não informado";

    // valor total

    const valor = Number(agendamento.valor);

    if (
        agendamento.valor !== undefined &&
        agendamento.valor !== null &&
        agendamento.valor !== "" &&
        Number.isFinite(valor) &&
        valor >= 0
    ) {
        valorTotal.textContent = valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    } else {
        valorTotal.textContent = "Valor não informado";
    }

    // alterar de data

    function formatarData(data) {

        return data.toLocaleDateString("pt-BR");

    }

    // prazo de pagamento

    function calcularPrazo() {

        const dataLimite = new Date();

        dataLimite.setHours(0, 0, 0, 0);

        dataLimite.setDate(dataLimite.getDate() + 3);

        return formatarData(dataLimite);

    }

    // formas de pagamento

    const opcoes = document.querySelectorAll(
        'input[name="pagamento"]'
    );

    opcoes.forEach(function (opcao) {

        opcao.addEventListener("change", function () {

            detalhes.innerHTML = "";

            // pix

            if (this.value === "pix") {

                detalhes.innerHTML = `

                    <div class="pagamento-pix">

                        <h3>Pagamento via Pix</h3>

                        <p>
                            Escaneie o QR Code abaixo
                            ou copie nossa chave Pix.
                        </p>

                        <img
                            src="${imagemQrCode}"
                            alt="QR Code para pagamento via Pix"
                            class="imagem-qrcode"
                        >

                        <p><strong>Chave Pix:</strong></p>

                        <div class="chave-pix">

                            <span>${chavePix}</span>

                            <button
                                type="button"
                                id="copiar-pix"
                            >
                                Copiar chave
                            </button>

                        </div>

                        <p class="aviso-pix">
                            Após realizar o pagamento,
                            aguarde a confirmação da clínica.
                        </p>

                    </div>

                `;

                document.getElementById("copiar-pix")
                    .addEventListener("click", function () {

                        navigator.clipboard.writeText(chavePix)
                            .then(function () {

                                alert("Chave Pix copiada!");

                            })
                            .catch(function () {

                                alert("Não foi possível copiar a chave.");

                            });

                    });

            }

            // cartao

            else if (this.value === "credito") {

                detalhes.innerHTML = `

                    <div class="pagamento-cartao">

                        <h3>Dados do cartão de crédito</h3>

                        <label for="numero-cartao">
                            Número do cartão
                        </label>

                        <input
                            type="text"
                            id="numero-cartao"
                            placeholder="0000 0000 0000 0000"
                            maxlength="19"
                            autocomplete="off"
                        >

                        <label for="nome-cartao">
                            Nome do titular
                        </label>

                        <input
                            type="text"
                            id="nome-cartao"
                            placeholder="Nome impresso no cartão"
                            autocomplete="off"
                        >

                        <div class="campos-cartao">

                            <div>

                                <label for="validade-cartao">
                                    Validade
                                </label>

                                <input
                                    type="text"
                                    id="validade-cartao"
                                    placeholder="MM/AA"
                                    maxlength="5"
                                    autocomplete="off"
                                >

                            </div>

                            <div>

                                <label for="cvv-cartao">
                                    CVV
                                </label>

                                <input
                                    type="password"
                                    id="cvv-cartao"
                                    placeholder="000"
                                    maxlength="4"
                                    autocomplete="off"
                                >

                            </div>

                        </div>

                    </div>

                `;

            }

            // pagamento presencial

            else if (this.value === "dinheiro") {

                detalhes.innerHTML = `

                    <div class="pagamento-presencial">

                        <h3>Pagamento presencial</h3>

                        <p>
                            Escolha quando deseja realizar
                            o pagamento:
                        </p>

                        <label>

                            <input
                                type="radio"
                                name="prazo-presencial"
                                value="dia-consulta"
                            >

                            Pagar no dia da consulta

                        </label>

                        <label>

                            <input
                                type="radio"
                                name="prazo-presencial"
                                value="tres-dias"
                            >

                            Pagar em até 3 dias

                        </label>

                        <div id="informacao-prazo"></div>

                    </div>

                `;

                // prazo

                const opcoesPresenciais =
                    document.querySelectorAll(
                        'input[name="prazo-presencial"]'
                    );

                opcoesPresenciais.forEach(function (opcaoPrazo) {

                    opcaoPrazo.addEventListener("change", function () {

                        const informacao =
                            document.getElementById("informacao-prazo");

                        if (this.value === "dia-consulta") {

                            informacao.innerHTML = `

                                <p class="data-limite">
                                    ${agendamento.data || "Data não informada"}
                                </p>

                                <p>
                                    O pagamento será realizado
                                    presencialmente na clínica,
                                    no dia da consulta.
                                </p>

                            `;

                        } else {

                            informacao.innerHTML = `

                                <p class="data-limite">
                                    Até ${calcularPrazo()}
                                </p>

                                <p>
                                    O pagamento deverá ser realizado
                                    presencialmente na clínica,
                                    em até 3 dias após a confirmação
                                    do agendamento.
                                </p>

                            `;

                        }

                    });

                });

            }

        });

    });

    // Cconfirmacao

    btnConfirmar.addEventListener("click", function () {

        const selecionado = document.querySelector(
            'input[name="pagamento"]:checked'
        );

        // verificacao da forma de pagamento selecionada

        if (!selecionado) {

            alert("Selecione uma forma de pagamento.");

            return;

        }

        let prazoPresencial = null;

        // validacao de pag cm cartao

        if (selecionado.value === "credito") {

            const numero =
                document.getElementById("numero-cartao");

            const nome =
                document.getElementById("nome-cartao");

            const validade =
                document.getElementById("validade-cartao");

            const cvv =
                document.getElementById("cvv-cartao");

            if (
                !numero.value.trim() ||
                !nome.value.trim() ||
                !validade.value.trim() ||
                !cvv.value.trim()
            ) {

                alert("Preencha todos os campos do cartão.");

                return;

            }

        }

        // validacao de pag presencial

        if (selecionado.value === "dinheiro") {

            const prazoSelecionado = document.querySelector(
                'input[name="prazo-presencial"]:checked'
            );

            if (!prazoSelecionado) {

                alert("Escolha quando deseja realizar o pagamento.");

                return;

            }

            prazoPresencial = prazoSelecionado.value;

        }

        // salvar

        const confirmacao = {

            ...agendamento,

            formaPagamento: selecionado.value,

            prazoPresencial: prazoPresencial,

            dataConfirmacao: formatarData(new Date()),

            status: "Aguardando confirmação"

        };

        localStorage.setItem(
            "confirmacaoAgendamento",
            JSON.stringify(confirmacao)
        );

        // mensagem de confirmação

        alert("Agendamento registrado com sucesso!");

    });

});
