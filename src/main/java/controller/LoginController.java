package com.realsanfra.controller;

import com.realsanfra.model.Usuario;
import com.realsanfra.repository.UsuarioRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Controller
public class LoginController {

    @Autowired
    private UsuarioRepository repository;

    @GetMapping("/")
    public String paginaInicial() {
        return "redirect:/login.html";
    }

    @PostMapping("/login")
    public String autenticar(@RequestParam String login,
                             @RequestParam String senha,
                             HttpSession session) {

        Optional<Usuario> usuario = repository.findByLoginAndSenha(login, senha);

        if (usuario.isPresent()) {
            session.setAttribute("usuarioLogado", usuario.get());
            return "redirect:/home.html";
        }

        return "redirect:/login.html?erro=1";
    }

    // Devolve os dados do usuário logado para o JavaScript da Home
    @GetMapping("/api/usuario-logado")
    @ResponseBody
    public Map<String, Object> getUsuarioLogado(HttpSession session) {
        Usuario u = (Usuario) session.getAttribute("usuarioLogado");
        Map<String, Object> dados = new HashMap<>();

        if (u != null) {
            dados.put("logado", true);
            dados.put("nome", u.getNome());
            dados.put("cargo", u.getCargo());
        } else {
            dados.put("logado", false);
        }
        return dados;
    }

    // Encerra a sessão ao clicar em Sair
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/login.html";
    }
}


