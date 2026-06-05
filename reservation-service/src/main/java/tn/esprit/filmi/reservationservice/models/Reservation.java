package tn.esprit.filmi.reservationservice.models;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String nomClient;
    private Integer filmId;
    private Integer seanceId;
    private Integer spectateurId;
    private Integer nombrePlaces;
    private LocalDate dateReservation;
    private String statut; // EN_ATTENTE, CONFIRMEE, ANNULEE
    private Double montant;

    public Reservation() {}

    // Getters and Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getNomClient() { return nomClient; }
    public void setNomClient(String nomClient) { this.nomClient = nomClient; }
    public Integer getFilmId() { return filmId; }
    public void setFilmId(Integer filmId) { this.filmId = filmId; }
    public Integer getSeanceId() { return seanceId; }
    public void setSeanceId(Integer seanceId) { this.seanceId = seanceId; }
    public Integer getSpectateurId() { return spectateurId; }
    public void setSpectateurId(Integer spectateurId) { this.spectateurId = spectateurId; }
    public Integer getNombrePlaces() { return nombrePlaces; }
    public void setNombrePlaces(Integer nombrePlaces) { this.nombrePlaces = nombrePlaces; }
    public LocalDate getDateReservation() { return dateReservation; }
    public void setDateReservation(LocalDate dateReservation) { this.dateReservation = dateReservation; }
    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }
    public Double getMontant() { return montant; }
    public void setMontant(Double montant) { this.montant = montant; }
}
