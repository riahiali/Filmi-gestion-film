package tn.esprit.filmi.reservationservice.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.reservationservice.models.Reservation;
import tn.esprit.filmi.reservationservice.services.ReservationService;
import java.util.List;
import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    @Autowired
    private ReservationService service;

    // Méthode pour créer une réservation
    @PostMapping
    public Reservation creer(@RequestBody Reservation r) { 
        return service.ajouterReservation(r); 
    }

    // Méthode pour lire toutes les réservations
    @GetMapping
    public List<Reservation> lire() { 
        return service.toutesReservations(); 
    }

    // Méthode pour lire les réservations par film ID
    @GetMapping("/film/{filmId}")
    public List<Reservation> lireParFilm(@PathVariable Integer filmId) { 
        return service.getReservationsParFilm(filmId); 
    }

    // Méthode pour modifier une réservation
    @PutMapping("/{id}")
    public Reservation modifier(@PathVariable Integer id, @RequestBody Reservation res) { 
        return service.modifierReservation(id, res); 
    }

    // Méthode pour confirmer une réservation
    @PutMapping("/{id}/confirmer")
    public Reservation confirmer(@PathVariable Integer id) { 
        return service.confirmerReservation(id); 
    }

    // Méthode pour annuler une réservation
    @PutMapping("/{id}/annuler")
    public void annuler(@PathVariable Integer id) { 
        service.annulerReservation(id); 
    }

    // Méthode pour supprimer une réservation définitivement
    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Integer id) { 
        service.supprimerReservationDefinitivement(id); 
    }

    // Nouvelle méthode pour récupérer les statistiques des films les plus visités
    @GetMapping("/stats/mostVisitedFilms")
    public Map<Integer, Long> getMostVisitedFilms() {
        return service.getMostVisitedFilms();
    }
}