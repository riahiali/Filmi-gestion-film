package tn.esprit.filmi.paiementservice.models;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Paiement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private Integer reservationId;
    private Double montant;
    private String modePaiement;
    private String statut; // EN_COURS, VALIDE, ECHOUE
    private LocalDateTime datePaiement;
}
