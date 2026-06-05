package tn.esprit.filmi.seanceservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SeanceDTO {
    private Integer id;
    private LocalDateTime dateHeure;
    private Double prix;
    private Integer filmId;
    private Integer salleId;
}
