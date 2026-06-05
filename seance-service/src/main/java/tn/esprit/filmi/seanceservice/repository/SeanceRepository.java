package tn.esprit.filmi.seanceservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.filmi.seanceservice.models.Seance;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SeanceRepository extends JpaRepository<Seance, Integer> {
    List<Seance> findByDateHeureAfter(LocalDateTime dateTime);
}
