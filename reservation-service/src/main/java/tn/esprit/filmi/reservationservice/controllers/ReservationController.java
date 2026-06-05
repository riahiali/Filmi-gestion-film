package tn.esprit.filmi.reservationservice.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.reservationservice.models.Reservation;
import tn.esprit.filmi.reservationservice.services.ReservationService;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    @Autowired
    private ReservationService service;

    @PostMapping
    public Reservation creer(@RequestBody Reservation r) { 
        return service.ajouterReservation(r); 
    }

    @GetMapping
    public List<Reservation> lire() { 
        return service.toutesReservations(); 
    }

    @GetMapping("/film/{filmId}")
    public List<Reservation> lireParFilm(@PathVariable Integer filmId) { 
        return service.getReservationsParFilm(filmId); 
    }

    @PutMapping("/{id}")
    public Reservation modifier(@PathVariable Integer id, @RequestBody Reservation res) { 
        return service.modifierReservation(id, res); 
    }

    @PutMapping("/{id}/confirm")
    public Reservation confirm(@PathVariable Integer id) {
        return service.confirmerReservation(id);
    }

    @PutMapping("/{id}/confirmer")
    public Reservation confirmer(@PathVariable Integer id) { 
        return service.confirmerReservation(id); 
    }

    @PutMapping("/{id}/annuler")
    public void annuler(@PathVariable Integer id) { 
        service.annulerReservation(id); 
    }

    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Integer id) { 
        service.supprimerReservationDefinitivement(id); 
    }

    @GetMapping("/user/{spectateurId}")
    public List<Reservation> getByUser(@PathVariable Integer spectateurId) {
        return service.getReservationsBySpectateur(spectateurId);
    }

    @GetMapping("/stats/most-visited-films")
    public Map<Integer, Long> getMostVisitedFilms() {
        return service.getMostVisitedFilms();
    }
}
