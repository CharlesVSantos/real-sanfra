document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const inputLogin = document.getElementById("login");
    const inputSenha = document.getElementById("senha");
    const toggleSenha = document.getElementById("toggleSenha");
    const mensagemErro = document.getElementById("mensagemErro");

    toggleSenha.addEventListener("click", () => {
        const tipo = inputSenha.getAttribute("type") === "password" ? "text" : "password";
        inputSenha.setAttribute("type", tipo);
        toggleSenha.textContent = tipo === "password" ? "👁️" : "🙈";
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get("erro") === "1") {
        mensagemErro.textContent = "Usuário ou senha inválidos!";
    }

    form.addEventListener("submit", (e) => {
        if (inputLogin.value.trim() === "" || inputSenha.value.trim() === "") {
            e.preventDefault();
            mensagemErro.textContent = "Preencha usuário e senha.";
        }
    });
});
