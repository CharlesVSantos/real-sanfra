package com.realsanfra.repository;

import com.realsanfra.model.Jogador;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JogadorRepository extends JpaRepository<Jogador, Long> {
    // Já traz o elenco ordenado pelo número da camisa
    List<Jogador> findAllByOrderByNumeroCamisaAsc();
}
