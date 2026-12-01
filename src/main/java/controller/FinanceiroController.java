package com.realsanfra.controller;

import com.realsanfra.model.Movimentacao;
import com.realsanfra.repository.MovimentacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/financeiro")
public class FinanceiroController {

    @Autowired
    private MovimentacaoRepository repository;

    @GetMapping
    public Map<String, Object> listarResumoEHistorico() {
        List<Movimentacao> lista = repository.findAllByOrderByDataMovimentacaoDescIdDesc();

        BigDecimal totalEntradas = BigDecimal.ZERO;
        BigDecimal totalSaidas = BigDecimal.ZERO;

        for (Movimentacao m : lista) {
            if ("ENTRADA".equalsIgnoreCase(m.getTipo())) {
                totalEntradas = totalEntradas.add(m.getValor());
            } else {
                totalSaidas = totalSaidas.add(m.getValor());
            }
        }

        Map<String, Object> resposta = new HashMap<>();
        resposta.put("entradas", totalEntradas);
        resposta.put("saidas", totalSaidas);
        resposta.put("saldo", totalEntradas.subtract(totalSaidas));
        resposta.put("movimentacoes", lista);
        return resposta;
    }

    @PostMapping
    public Movimentacao registrar(@RequestBody Movimentacao movimentacao) {
        return repository.save(movimentacao);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
