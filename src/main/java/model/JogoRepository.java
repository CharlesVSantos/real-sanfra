package com.realsanfra.repository;

import com.realsanfra.model.Jogo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JogoRepository extends JpaRepository<Jogo, Long> {
    // Ordena do jogo mais recente/futuro para o mais antigo
    List<Jogo> findAllByOrderByDataHoraDesc();
}

