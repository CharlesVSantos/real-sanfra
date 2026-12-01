package com.realsanfra.controller;

import com.realsanfra.model.Jogo;
import com.realsanfra.repository.JogoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jogos")
public class JogoController {

    @Autowired
    private JogoRepository repository;

    @GetMapping
    public List<Jogo> listarTodos() {
        return repository.findAllByOrderByDataHoraDesc();
    }

    @PostMapping
    public Jogo agendar(@RequestBody Jogo jogo) {
        jogo.setStatus("AGENDADO");
        return repository.save(jogo);
    }

    @PutMapping("/{id}/placar")
    public Jogo registrarPlacar(@PathVariable Long id, @RequestBody Map<String, Integer> placar) {
        Jogo jogo = repository.findById(id).orElseThrow();
        jogo.setGolsSanfra(placar.get("golsSanfra"));
        jogo.setGolsAdversario(placar.get("golsAdversario"));
        jogo.setStatus("FINALIZADO");
        return repository.save(jogo);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}

