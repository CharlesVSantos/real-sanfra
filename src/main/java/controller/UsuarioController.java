package com.realsanfra.controller;

import com.realsanfra.model.Usuario;
import com.realsanfra.repository.UsuarioRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioRepository repository;

    private boolean isAdmin(HttpSession session) {
        Usuario logado = (Usuario) session.getAttribute("usuarioLogado");
        return logado != null && "ADMIN".equalsIgnoreCase(logado.getCargo());
    }

    @GetMapping
    public ResponseEntity<?> listar(HttpSession session) {
        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Acesso restrito à Diretoria.");
        }
        List<Usuario> lista = repository.findAll();
        // Oculta a senha antes de enviar para a tela
        lista.forEach(u -> u.setSenha("******"));
        return ResponseEntity.ok(lista);
    }

    @PostMapping
    public ResponseEntity<?> cadastrar(@RequestBody Usuario novoUsuario, HttpSession session) {
        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Acesso restrito à Diretoria.");
        }

        if (repository.existsByLogin(novoUsuario.getLogin())) {
            return ResponseEntity.badRequest().body(Map.of("erro", "Este login já está em uso!"));
        }

        Usuario salvo = repository.save(novoUsuario);
        salvo.setSenha("******");
        return ResponseEntity.ok(salvo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id, HttpSession session) {
        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Acesso restrito à Diretoria.");
        }

        Usuario logado = (Usuario) session.getAttribute("usuarioLogado");
        if (logado.getId().equals(id)) {
            return ResponseEntity.badRequest().body(Map.of("erro", "Você não pode excluir seu próprio usuário!"));
        }

        repository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
