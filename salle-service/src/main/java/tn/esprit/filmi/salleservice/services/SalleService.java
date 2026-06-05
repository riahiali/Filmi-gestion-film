package tn.esprit.filmi.salleservice.services;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import tn.esprit.filmi.salleservice.config.KafkaTopicsConfig;
import tn.esprit.filmi.salleservice.models.Salle;
import tn.esprit.filmi.salleservice.repository.SalleRepository;
import tn.esprit.filmi.salleservice.dto.SalleDTO;
import tn.esprit.filmi.salleservice.config.RabbitMQConfig;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SalleService {
    private final SalleRepository salleRepository;
    private final RabbitTemplate rabbitTemplate;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public SalleService(SalleRepository salleRepository, RabbitTemplate rabbitTemplate, KafkaTemplate<String, String> kafkaTemplate) {
        this.salleRepository = salleRepository;
        this.rabbitTemplate = rabbitTemplate;
        this.kafkaTemplate = kafkaTemplate;
    }

    public List<SalleDTO> getAllSalles() {
        return salleRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public SalleDTO getSalleById(Integer id) {
        Salle salle = salleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Salle not found"));
        return mapToDTO(salle);
    }

    public SalleDTO createSalle(SalleDTO salleDTO) {
        Salle salle = Salle.builder()
                .nom(salleDTO.getNom())
                .capacite(salleDTO.getCapacite())
                .typeSalle(salleDTO.getTypeSalle())
                .statut(salleDTO.getStatut())
                .build();
        Salle saved = salleRepository.save(salle);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.SALLE_CREATED, "Salle created: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.SALLE_EVENTS, "SALLE_CREATED:" + saved.getId());
        return mapToDTO(saved);
    }

    public SalleDTO updateSalle(Integer id, SalleDTO salleDTO) {
        Salle salle = salleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Salle not found"));
        salle.setNom(salleDTO.getNom());
        salle.setCapacite(salleDTO.getCapacite());
        salle.setTypeSalle(salleDTO.getTypeSalle());
        salle.setStatut(salleDTO.getStatut());
        Salle saved = salleRepository.save(salle);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.SALLE_UPDATED, "Salle updated: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.SALLE_EVENTS, "SALLE_UPDATED:" + saved.getId());
        return mapToDTO(saved);
    }

    public void deleteSalle(Integer id) {
        salleRepository.deleteById(id);
        kafkaTemplate.send(KafkaTopicsConfig.SALLE_EVENTS, "SALLE_DELETED:" + id);
    }

    public double getOccupancyRate(Integer id) {
        // Placeholder: In a real app, this would query seance-service or reservation-service
        return 0.75; // 75% occupancy
    }

    public List<SalleDTO> getAvailableSalles() {
        return salleRepository.findByStatut("AVAILABLE").stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private SalleDTO mapToDTO(Salle salle) {
        return new SalleDTO(salle.getId(), salle.getNom(), salle.getCapacite(), salle.getTypeSalle(), salle.getStatut());
    }
}
