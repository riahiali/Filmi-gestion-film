package tn.esprit.filmi.seanceservice.config;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class CatalogEventListener {

    @KafkaListener(topics = KafkaTopicsConfig.FILM_EVENTS, groupId = "seance-service")
    public void handleFilmEvent(String message) {
        System.out.println("[SeanceService] Received film Kafka event: " + message);
    }

    @KafkaListener(topics = KafkaTopicsConfig.SALLE_EVENTS, groupId = "seance-service")
    public void handleSalleEvent(String message) {
        System.out.println("[SeanceService] Received salle Kafka event: " + message);
    }
}
