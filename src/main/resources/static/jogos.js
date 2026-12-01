document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formJogo");
    const listaJogos = document.getElementById("listaJogos");

    // Verifica sessão
    fetch("/api/usuario-logado")
        .then(res => res.json())
        .then(dados => {
            if (!dados.logado) window.location.href = "/login.html";
        });

    function formatarData(dataIso) {
        const data = new Date(dataIso);
        return data.toLocaleDateString("pt-BR") + " às " +
            data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    }

    async function carregarJogos() {
        const res = await fetch("/api/jogos");
        const jogos = await res.json();
        listaJogos.innerHTML = "";

        jogos.forEach(j => {
            let classeResultado = "";
            let textoPlacar = "VS";

            if (j.status === "FINALIZADO") {
                textoPlacar = `<span class="placar-numero">${j.golsSanfra} x ${j.golsAdversario}</span>`;
                if (j.golsSanfra > j.golsAdversario) classeResultado = "vitoria";
                else if (j.golsSanfra < j.golsAdversario) classeResultado = "derrota";
                else classeResultado = "empate";
            }

            // Mostra botão de WhatsApp apenas se o jogo ainda estiver AGENDADO
            const botaoZap = j.status === "AGENDADO"
                ? `<button class="btn-whatsapp" onclick="convocarWhatsApp('${j.adversario}', '${j.dataHora}', '${j.localJogo}', '${j.tipo}')">📲 Convocar</button>`
                : "";

            const card = document.createElement("div");
            card.className = `jogo-card ${classeResultado}`;
            card.innerHTML = `
                <div>
                    <div class="jogo-meta">
                        <span class="badge-tipo">${j.tipo}</span>
                        📅 ${formatarData(j.dataHora)} • 📍 ${j.localJogo}
                    </div>
                    <div class="placar-box">
                        <span>Real Sanfra</span>
                        ${textoPlacar}
                        <span>${j.adversario}</span>
                    </div>
                </div>

                <div class="jogo-acoes">
                    ${botaoZap}
                    <button class="btn-placar" onclick="lancarPlacar(${j.id}, '${j.adversario}')">
                        ${j.status === "FINALIZADO" ? "✏️ Editar Placar" : "⚽ Lançar Placar"}
                    </button>
                    <button class="btn-excluir" onclick="removerJogo(${j.id})" title="Excluir partida">🗑️</button>
                </div>
            `;
            listaJogos.appendChild(card);
        });
    }

    // Monta e abre a lista de presença pronta no WhatsApp
    window.convocarWhatsApp = (adversario, dataHora, localJogo, tipo) => {
        const dataFormatada = formatarData(dataHora);

        const mensagem =
            `🏆 *CONVOCAÇÃO - REAL SANFRA SOCIETY* 🏆
━━━━━━━━━━━━━━━━━━━━
⚽ *Real Sanfra* 🆚 *${adversario}*
🏅 *Tipo:* ${tipo}
📅 *Data:* ${dataFormatada}
📍 *Local:* ${localJogo}
⏰ *Chegar 20 min antes!*

📋 *LISTA DE PRESENÇA (Bora confirmar!)*
🧤 *Goleiros:*
1 - 
2 - 

🏃‍♂️ *Linha:*
1 - 
2 - 
3 - 
4 - 
5 - 
6 - 
7 - 
8 - 
9 - 
10 - 
11 - 
12 - 

⚠️ _Quem confirmar e não puder ir, avisar com antecedência!_`;

        const url = `https://wa.me{encodeURIComponent(mensagem)}`;
        window.open(url, "_blank");
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const novoJogo = {
            adversario: document.getElementById("adversario").value,
            dataHora: document.getElementById("dataHora").value,
            localJogo: document.getElementById("localJogo").value,
            tipo: document.getElementById("tipo").value
        };

        await fetch("/api/jogos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoJogo)
        });

        form.reset();
        carregarJogos();
    });

    window.lancarPlacar = async (id, adversario) => {
        const golsSanfra = prompt("Quantos gols o REAL SANFRA fez?");
        if (golsSanfra === null || golsSanfra === "") return;

        const golsAdversario = prompt(`Quantos gols o ${adversario} fez?`);
        if (golsAdversario === null || golsAdversario === "") return;

        await fetch(`/api/jogos/${id}/placar`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                golsSanfra: parseInt(golsSanfra),
                golsAdversario: parseInt(golsAdversario)
            })
        });

        carregarJogos();
    };

    window.removerJogo = async (id) => {
        if (confirm("Deseja excluir esta partida?")) {
            await fetch(`/api/jogos/${id}`, { method: "DELETE" });
            carregarJogos();
        }
    };

    carregarJogos();
});
