package com.realsanfra.controller;

import com.realsanfra.model.Jogador;
import com.realsanfra.model.Jogo;
import com.realsanfra.model.Movimentacao;
import com.realsanfra.repository.JogadorRepository;
import com.realsanfra.repository.JogoRepository;
import com.realsanfra.repository.MovimentacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private JogadorRepository jogadorRepo;

    @Autowired
    private JogoRepository jogoRepo;

    @Autowired
    private MovimentacaoRepository movRepo;

    @GetMapping
    public Map<String, Object> obterResumoGeral() {
        Map<String, Object> resumo = new HashMap<>();

        // 1. Elenco e Artilheiro
        List<Jogador> jogadores = jogadorRepo.findAll();
        resumo.put("totalJogadores", jogadores.size());

        Jogador artilheiro = jogadores.stream()
                .max(Comparator.comparingInt(j -> j.getGols() != null ? j.getGols() : 0))
                .orElse(null);

        if (artilheiro != null && artilheiro.getGols() > 0) {
            String nomeArt = (artilheiro.getApelido() != null && !artilheiro.getApelido().isBlank())
                    ? artilheiro.getApelido() : artilheiro.getNome();
            resumo.put("artilheiro", nomeArt + " (" + artilheiro.getGols() + " gols)");
        } else {
            resumo.put("artilheiro", "Nenhum gol registrado");
        }

        // 2. Jogos (Próximo jogo agendado + Placar da temporada)
        List<Jogo> jogos = jogoRepo.findAllByOrderByDataHoraDesc();
        int vitorias = 0, empates = 0, derrotas = 0, finalizados = 0;

        for (Jogo j : jogos) {
            if ("FINALIZADO".equalsIgnoreCase(j.getStatus()) && j.getGolsSanfra() != null && j.getGolsAdversario() != null) {
                finalizados++;
                if (j.getGolsSanfra() > j.getGolsAdversario()) vitorias++;
                else if (j.getGolsSanfra() < j.getGolsAdversario()) derrotas++;
                else empates++;
            }
        }

        resumo.put("jogosFinalizados", finalizados);
        resumo.put("retrospecto", vitorias + "V • " + empates + "E • " + derrotas + "D");

        // Pega o próximo jogo agendado mais próximo da data atual
        Jogo proximoJogo = jogos.stream()
                .filter(j -> "AGENDADO".equalsIgnoreCase(j.getStatus()))
                .filter(j -> j.getDataHora().isAfter(LocalDateTime.now().minusHours(2)))
                .min(Comparator.comparing(Jogo::getDataHora))
                .orElse(null);

        resumo.put("proximoJogo", proximoJogo);

        // 3. Saldo Financeiro
        List<Movimentacao> movimentacoes = movRepo.findAll();
        BigDecimal saldo = BigDecimal.ZERO;
        for (Movimentacao m : movimentacoes) {
            if ("ENTRADA".equalsIgnoreCase(m.getTipo())) {
                saldo = saldo.add(m.getValor());
            } else {
                saldo = saldo.subtract(m.getValor());
            }
        }
        resumo.put("saldoCaixa", saldo);

        return resumo;
    }
}
