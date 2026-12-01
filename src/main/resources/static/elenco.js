document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formJogador");
    const listaElenco = document.getElementById("listaElenco");
    const totalAtletas = document.getElementById("totalAtletas");

    // Verifica sessão
    fetch("/api/usuario-logado")
        .then(res => res.json())
        .then(dados => {
            if (!dados.logado) window.location.href = "/login.html";
        });

    // Carrega jogadores do MariaDB
    async function carregarElenco() {
        const res = await fetch("/api/jogadores");
        const jogadores = await res.json();

        totalAtletas.textContent = jogadores.length;
        listaElenco.innerHTML = "";

        jogadores.forEach(j => {
            const nomeExibicao = j.apelido ? `${j.apelido} (${j.nome})` : j.nome;

            const card = document.createElement("div");
            card.className = "jogador-card";
            card.innerHTML = `
                <div class="jogador-topo">
                    <div class="camisa-badge">#${j.numeroCamisa}</div>
                    <div class="jogador-info">
                        <h4>${nomeExibicao}</h4>
                        <span>${j.posicao}</span>
                    </div>
                </div>
                <div class="jogador-acoes">
                    <button class="btn-gol" onclick="somarGol(${j.id})">⚽ ${j.gols} Gols (+1)</button>
                    <button class="btn-excluir" onclick="removerJogador(${j.id})" title="Remover atleta">🗑️</button>
                </div>
            `;
            listaElenco.appendChild(card);
        });
    }

    // Cadastra novo jogador
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const novoJogador = {
            nome: document.getElementById("nome").value,
            apelido: document.getElementById("apelido").value,
            numeroCamisa: parseInt(document.getElementById("numeroCamisa").value),
            posicao: document.getElementById("posicao").value
        };

        await fetch("/api/jogadores", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoJogador)
        });

        form.reset();
        carregarElenco();
    });

    // Funções globais para os botões do card
    window.somarGol = async (id) => {
        await fetch(`/api/jogadores/${id}/gol`, { method: "PUT" });
        carregarElenco();
    };

    window.removerJogador = async (id) => {
        if (confirm("Remover este jogador do elenco do Real Sanfra?")) {
            await fetch(`/api/jogadores/${id}`, { method: "DELETE" });
            carregarElenco();
        }
    };

    carregarElenco();
});
