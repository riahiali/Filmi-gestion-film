package tn.esprit.filmi.salleservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SalleDTO {
    private Integer id;
    private String nom;
    private Integer capacite;
    private String typeSalle;
    private String statut;
}
