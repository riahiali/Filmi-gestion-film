package tn.esprit.filmi.reservationservice.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.esprit.filmi.reservationservice.models.Reservation;
import tn.esprit.filmi.reservationservice.repository.ReservationRepository;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import java.util.List;
import java.time.LocalDate;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReservationService {
    @Autowired
    private ReservationRepository repository;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    public Reservation ajouterReservation(Reservation res) {
        res.setStatut("EN_ATTENTE");
        res.setDateReservation(LocalDate.now());
        return repository.save(res);
    }

    public List<Reservation> toutesReservations() {
        return repository.findAll();
    }

    public Reservation modifierReservation(Integer id, Reservation nouvellesDonnees) {
        Reservation res = repository.findById(id).orElseThrow();
        res.setNomClient(nouvellesDonnees.getNomClient());
        res.setFilmId(nouvellesDonnees.getFilmId());
        res.setMontant(nouvellesDonnees.getMontant());
        return repository.save(res);
    }

    public void supprimerReservationDefinitivement(Integer id) {
        repository.deleteById(id);
    }

    // Advanced Feature
    public List<Reservation> getReservationsParFilm(Integer filmId) {
        return repository.findByFilmId(filmId);
    }

    public Reservation confirmerReservation(Integer id) {
        Reservation res = repository.findById(id).orElseThrow();
        res.setStatut("CONFIRMEE");
        Reservation saved = repository.save(res);
        rabbitTemplate.convertAndSend("reservationExchange", "reservationConfirmee", "Reservation confirmée pour: " + res.getNomClient());
        return saved;
    }

    public void annulerReservation(Integer id) {
        Reservation res = repository.findById(id).orElseThrow();
        res.setStatut("ANNULEE");
        repository.save(res);
    }

    // Advanced Feature: Statistics for most visited films
    public Map<Integer, Long> getMostVisitedFilms() {
        return repository.findAll().stream()
                .collect(Collectors.groupingBy(Reservation::getFilmId, Collectors.counting()))
                .entrySet().stream()
                .sorted(Map.Entry.<Integer, Long>comparingByValue().reversed())
                .collect(Collectors.toMap(
                        Map.Entry::getKey,
                        Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue,
                        LinkedHashMap::new
                ));
    }
}