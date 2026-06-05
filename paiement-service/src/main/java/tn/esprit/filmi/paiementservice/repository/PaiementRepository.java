package tn.esprit.filmi.paiementservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.filmi.paiementservice.models.Paiement;

@Repository
public interface PaiementRepository extends JpaRepository<Paiement, Integer> {
}
