package com.realsanfra.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "jogos")
public class Jogo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String adversario;
    private LocalDateTime dataHora;
    private String localJogo;
    private String tipo; // Amistoso, Campeonato, Festival
    private Integer golsSanfra;
    private Integer golsAdversario;
    private String status = "AGENDADO"; // AGENDADO ou FINALIZADO

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getAdversario() { return adversario; }
    public void setAdversario(String adversario) { this.adversario = adversario; }

    public LocalDateTime getDataHora() { return dataHora; }
    public void setDataHora(LocalDateTime dataHora) { this.dataHora = dataHora; }

    public String getLocalJogo() { return localJogo; }
    public void setLocalJogo(String localJogo) { this.localJogo = localJogo; }

    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }

    public Integer getGolsSanfra() { return golsSanfra; }
    public void setGolsSanfra(Integer golsSanfra) { this.golsSanfra = golsSanfra; }

    public Integer getGolsAdversario() { return golsAdversario; }
    public void setGolsAdversario(Integer golsAdversario) { this.golsAdversario = golsAdversario; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
