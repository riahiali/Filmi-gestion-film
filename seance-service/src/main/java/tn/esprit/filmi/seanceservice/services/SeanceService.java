package tn.esprit.filmi.seanceservice.services;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import tn.esprit.filmi.seanceservice.config.KafkaTopicsConfig;
import tn.esprit.filmi.seanceservice.models.Seance;
import tn.esprit.filmi.seanceservice.repository.SeanceRepository;
import tn.esprit.filmi.seanceservice.dto.SeanceDTO;
import tn.esprit.filmi.seanceservice.clients.FilmClient;
import tn.esprit.filmi.seanceservice.clients.SalleClient;
import tn.esprit.filmi.seanceservice.config.RabbitMQConfig;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SeanceService {
    private final SeanceRepository seanceRepository;
    private final FilmClient filmClient;
    private final SalleClient salleClient;
    private final RabbitTemplate rabbitTemplate;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public SeanceService(SeanceRepository seanceRepository, FilmClient filmClient, SalleClient salleClient, RabbitTemplate rabbitTemplate, KafkaTemplate<String, String> kafkaTemplate) {
        this.seanceRepository = seanceRepository;
        this.filmClient = filmClient;
        this.salleClient = salleClient;
        this.rabbitTemplate = rabbitTemplate;
        this.kafkaTemplate = kafkaTemplate;
    }

    public List<SeanceDTO> getAllSeances() {
        return seanceRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public SeanceDTO getSeanceById(Integer id) {
        Seance seance = seanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Seance not found"));
        return mapToDTO(seance);
    }

    public SeanceDTO createSeance(SeanceDTO seanceDTO) {
        // Validate film and salle existence
        filmClient.getFilmById(seanceDTO.getFilmId());
        salleClient.getSalleById(seanceDTO.getSalleId());

        Seance seance = Seance.builder()
                .dateHeure(seanceDTO.getDateHeure())
                .prix(seanceDTO.getPrix())
                .filmId(seanceDTO.getFilmId())
                .salleId(seanceDTO.getSalleId())
                .build();
        Seance saved = seanceRepository.save(seance);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.SEANCE_CREATED, "Seance created: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.SEANCE_EVENTS, "SEANCE_CREATED:" + saved.getId());
        return mapToDTO(saved);
    }

    public SeanceDTO updateSeance(Integer id, SeanceDTO seanceDTO) {
        Seance seance = seanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Seance not found"));
        seance.setDateHeure(seanceDTO.getDateHeure());
        seance.setPrix(seanceDTO.getPrix());
        seance.setFilmId(seanceDTO.getFilmId());
        seance.setSalleId(seanceDTO.getSalleId());
        Seance saved = seanceRepository.save(seance);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.SEANCE_UPDATED, "Seance updated: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.SEANCE_EVENTS, "SEANCE_UPDATED:" + saved.getId());
        return mapToDTO(saved);
    }

    public void deleteSeance(Integer id) {
        seanceRepository.deleteById(id);
        kafkaTemplate.send(KafkaTopicsConfig.SEANCE_EVENTS, "SEANCE_DELETED:" + id);
    }

    public List<SeanceDTO> getUpcomingSeances() {
        return seanceRepository.findByDateHeureAfter(LocalDateTime.now()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public double getRevenueEstimation() {
        // Placeholder calculation
        return seanceRepository.findAll().stream()
                .mapToDouble(s -> s.getPrix() * 50) // Assuming 50 tickets per seance
                .sum();
    }

    private SeanceDTO mapToDTO(Seance seance) {
        return new SeanceDTO(seance.getId(), seance.getDateHeure(), seance.getPrix(), seance.getFilmId(), seance.getSalleId());
    }
}
