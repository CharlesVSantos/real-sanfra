document.addEventListener("DOMContentLoaded", async () => {
    const boasVindas = document.getElementById("boasVindas");

    // 1. Verifica sessão do usuário
    try {
        const resUser = await fetch("/api/usuario-logado");
        const dadosUser = await resUser.json();

        if (!dadosUser.logado) {
            window.location.href = "/login.html";
            return;
        }
        boasVindas.textContent = `Olá, ${dadosUser.nome} (${dadosUser.cargo})`;
    } catch (erro) {
        console.error("Erro ao verificar sessão:", erro);
    }

    // 2. Carrega os indicadores reais do banco MariaDB
    try {
        const resDash = await fetch("/api/dashboard");
        const dash = await resDash.json();

        // Jogos e retrospecto
        document.getElementById("statJogos").textContent = dash.jogosFinalizados;
        document.getElementById("statRetrospecto").textContent = dash.retrospecto;

        // Elenco e artilheiro
        document.getElementById("statElenco").textContent = dash.totalJogadores;
        document.getElementById("statArtilheiro").textContent = `Artilheiro: ${dash.artilheiro}`;

        // Saldo em caixa
        const elCaixa = document.getElementById("statCaixa");
        const saldoNum = Number(dash.saldoCaixa);
        elCaixa.textContent = saldoNum.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
        elCaixa.style.color = saldoNum < 0 ? "#C62828" : "#1E7E34";

        // Próximo jogo agendado
        if (dash.proximoJogo) {
            const pj = dash.proximoJogo;
            const data = new Date(pj.dataHora);
            const dataFormatada = data.toLocaleDateString("pt-BR") + " às " +
                data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

            document.getElementById("jogoTipo").textContent = `PRÓXIMO JOGO • ${pj.tipo.toUpperCase()}`;
            document.getElementById("jogoAdversario").textContent = pj.adversario;
            document.getElementById("jogoInfo").textContent = `📅 ${dataFormatada} • 📍 ${pj.localJogo}`;
        }
    } catch (erro) {
        console.error("Erro ao carregar dados do dashboard:", erro);
    }
});
