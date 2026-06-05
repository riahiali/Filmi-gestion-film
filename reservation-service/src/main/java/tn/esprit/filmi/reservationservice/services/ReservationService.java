package tn.esprit.filmi.reservationservice.services;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import tn.esprit.filmi.reservationservice.config.KafkaTopicsConfig;
import tn.esprit.filmi.reservationservice.clients.SeanceClient;
import tn.esprit.filmi.reservationservice.config.RabbitMQConfig;
import tn.esprit.filmi.reservationservice.models.Reservation;
import tn.esprit.filmi.reservationservice.repository.ReservationRepository;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReservationService {
    @Autowired
    private ReservationRepository repository;

    @Autowired
    private RabbitTemplate rabbitTemplate;

    @Autowired
    private SeanceClient seanceClient;

    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    public Reservation ajouterReservation(Reservation res) {
        if (res.getSeanceId() != null) {
            seanceClient.getSeanceById(res.getSeanceId());
        }
        res.setStatut("EN_ATTENTE");
        res.setDateReservation(LocalDate.now());
        Reservation saved = repository.save(res);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.ROUTING_CREATED, "Reservation created: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.RESERVATION_EVENTS, "RESERVATION_CREATED:" + saved.getId());
        return saved;
    }

    public List<Reservation> toutesReservations() {
        return repository.findAll();
    }

    public Reservation modifierReservation(Integer id, Reservation nouvellesDonnees) {
        Reservation res = repository.findById(id).orElseThrow();
        res.setNomClient(nouvellesDonnees.getNomClient());
        res.setFilmId(nouvellesDonnees.getFilmId());
        res.setSeanceId(nouvellesDonnees.getSeanceId());
        res.setSpectateurId(nouvellesDonnees.getSpectateurId());
        res.setNombrePlaces(nouvellesDonnees.getNombrePlaces());
        res.setMontant(nouvellesDonnees.getMontant());
        Reservation saved = repository.save(res);
        kafkaTemplate.send(KafkaTopicsConfig.RESERVATION_EVENTS, "RESERVATION_UPDATED:" + saved.getId());
        return saved;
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
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.ROUTING_CONFIRMED, "Reservation confirmed: " + res.getId());
        kafkaTemplate.send(KafkaTopicsConfig.RESERVATION_EVENTS, "RESERVATION_CONFIRMED:" + saved.getId());
        return saved;
    }

    public void annulerReservation(Integer id) {
        Reservation res = repository.findById(id).orElseThrow();
        res.setStatut("ANNULEE");
        repository.save(res);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.ROUTING_CANCELLED, "Reservation cancelled: " + res.getId());
        kafkaTemplate.send(KafkaTopicsConfig.RESERVATION_EVENTS, "RESERVATION_CANCELLED:" + res.getId());
    }

    public List<Reservation> getReservationsBySpectateur(Integer spectateurId) {
        return repository.findBySpectateurId(spectateurId);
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
