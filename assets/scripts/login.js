const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("E-mail").value.trim();
    const senha = document.getElementById("Senha").value;
    const telefone = document.getElementById("Telefone").value.trim();

    // Ve se todos os campos foram preenchidos
    if (email === "" || senha === "" || telefone === "") {
        alert("Preencha todos os campos!");
        return;
    }

    //  formato do e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Digite um e-mail válido!");
        return;
    }

    // tamanho da senha
    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    // Verifica o telefone
    const numero = telefone.replace(/\D/g, "");

    if (numero.length < 10 || numero.length > 11) {
        alert("Digite um telefone válido!");
        return;
    }

    alert("Formulário preenchido corretamente!");

    window.location.href = "figma/index.html";
});