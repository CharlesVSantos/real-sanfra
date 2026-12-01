document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formUsuario");
    const listaUsuarios = document.getElementById("listaUsuarios");
    const msgFeedback = document.getElementById("msgFeedback");

    // Verifica se está logado e se é ADMIN
    fetch("/api/usuario-logado")
        .then(res => res.json())
        .then(dados => {
            if (!dados.logado) {
                window.location.href = "/login.html";
            } else if (dados.cargo !== "ADMIN") {
                alert("Acesso restrito apenas para a Diretoria!");
                window.location.href = "/home.html";
            } else {
                carregarUsuarios();
            }
        });

    async function carregarUsuarios() {
        const res = await fetch("/api/usuarios");
        if (!res.ok) return;

        const usuarios = await res.json();
        listaUsuarios.innerHTML = "";

        usuarios.forEach(u => {
            const isAdmin = u.cargo === "ADMIN";
            const item = document.createElement("div");
            item.className = `usuario-item ${isAdmin ? "admin" : ""}`;
            item.innerHTML = `
                <div class="usuario-info">
                    <h4>
                        ${u.nome}
                        <span class="badge-cargo">${isAdmin ? "👑 DIRETORIA" : "⚽ JOGADOR"}</span>
                    </h4>
                    <span>Login: <strong>${u.login}</strong></span>
                </div>
                <button class="btn-excluir" onclick="removerUsuario(${u.id})" title="Remover acesso">🗑️</button>
            `;
            listaUsuarios.appendChild(item);
        });
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        msgFeedback.textContent = "";

        const novoUsuario = {
            nome: document.getElementById("nome").value.trim(),
            login: document.getElementById("login").value.trim().toLowerCase(),
            senha: document.getElementById("senha").value,
            cargo: document.getElementById("cargo").value
        };

        const res = await fetch("/api/usuarios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoUsuario)
        });

        if (res.ok) {
            form.reset();
            carregarUsuarios();
        } else {
            const erro = await res.json();
            msgFeedback.textContent = erro.erro || "Erro ao cadastrar usuário.";
        }
    });

    window.removerUsuario = async (id) => {
        if (confirm("Remover o acesso deste usuário?")) {
            const res = await fetch(`/api/usuarios/${id}`, { method: "DELETE" });
            if (res.ok) {
                carregarUsuarios();
            } else {
                const erro = await res.json();
                alert(erro.erro || "Não foi possível excluir.");
            }
        }
    };
});
