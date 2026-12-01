document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formCaixa");
    const listaMov = document.getElementById("listaMovimentacoes");
    const elEntradas = document.getElementById("totalEntradas");
    const elSaidas = document.getElementById("totalSaidas");
    const elSaldo = document.getElementById("saldoAtual");
    const inputData = document.getElementById("dataMovimentacao");

    // Preenche data de hoje por padrão
    inputData.value = new Date().toISOString().split("T")[0];

    // Verifica sessão
    fetch("/api/usuario-logado")
        .then(res => res.json())
        .then(dados => {
            if (!dados.logado) window.location.href = "/login.html";
        });

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function formatarData(dataIso) {
        const [ano, mes, dia] = dataIso.split("-");
        return `${dia}/${mes}/${ano}`;
    }

    async function carregarCaixa() {
        const res = await fetch("/api/financeiro");
        const dados = await res.json();

        elEntradas.textContent = formatarMoeda(dados.entradas);
        elSaidas.textContent = formatarMoeda(dados.saidas);
        elSaldo.textContent = formatarMoeda(dados.saldo);

        listaMov.innerHTML = "";

        dados.movimentacoes.forEach(m => {
            const isSaida = m.tipo === "SAIDA";
            const sinal = isSaida ? "-" : "+";

            const item = document.createElement("div");
            item.className = `item-extrato ${isSaida ? "saida" : ""}`;
            item.innerHTML = `
                <div class="item-info">
                    <h4>${m.descricao}</h4>
                    <span>📅 ${formatarData(m.dataMovimentacao)} • 🏷️ ${m.categoria}</span>
                </div>
                <div class="item-direita">
                    <span class="valor-badge">${sinal} ${formatarMoeda(m.valor)}</span>
                    <button class="btn-excluir" onclick="removerMovimentacao(${m.id})" title="Excluir lançamento">🗑️</button>
                </div>
            `;
            listaMov.appendChild(item);
        });
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const novaMov = {
            descricao: document.getElementById("descricao").value,
            tipo: document.getElementById("tipo").value,
            categoria: document.getElementById("categoria").value,
            valor: parseFloat(document.getElementById("valor").value),
            dataMovimentacao: inputData.value
        };

        await fetch("/api/financeiro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novaMov)
        });

        form.reset();
        inputData.value = new Date().toISOString().split("T")[0];
        carregarCaixa();
    });

    window.removerMovimentacao = async (id) => {
        if (confirm("Remover este lançamento do caixa?")) {
            await fetch(`/api/financeiro/${id}`, { method: "DELETE" });
            carregarCaixa();
        }
    };

    carregarCaixa();
});
