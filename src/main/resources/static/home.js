document.addEventListener("DOMContentLoaded", async () => {
    const boasVindas = document.getElementById("boasVindas");

    try {
        const resposta = await fetch("/api/usuario-logado");
        const dados = await resposta.json();

        if (!dados.logado) {
            // Se tentar abrir home.html direto sem logar, volta pro login
            window.location.href = "/login.html";
            return;
        }

        boasVindas.textContent = `Olá, ${dados.nome} (${dados.cargo})`;
    } catch (erro) {
        console.error("Erro ao verificar sessão:", erro);
    }
});
