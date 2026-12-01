package com.realsanfra.controller;

import com.realsanfra.model.Jogador;
import com.realsanfra.repository.JogadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jogadores")
public class JogadorController {

    @Autowired
    private JogadorRepository repository;

    @GetMapping
    public List<Jogador> listarTodos() {
        return repository.findAllByOrderByNumeroCamisaAsc();
    }

    @PostMapping
    public Jogador cadastrar(@RequestBody Jogador jogador) {
        if (jogador.getGols() == null) jogador.setGols(0);
        return repository.save(jogador);
    }

    @PutMapping("/{id}/gol")
    public Jogador adicionarGol(@PathVariable Long id) {
        Jogador j = repository.findById(id).orElseThrow();
        j.setGols(j.getGols() + 1);
        return repository.save(j);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
