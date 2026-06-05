package tn.esprit.filmi.reservationservice.config;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class SeanceEventListener {

    @RabbitListener(queues = RabbitMQConfig.SEANCE_QUEUE)
    public void handleSeanceRabbitEvent(String message) {
        System.out.println("[ReservationService] Received seance RabbitMQ event: " + message);
    }

    @KafkaListener(topics = KafkaTopicsConfig.SEANCE_EVENTS, groupId = "reservation-service")
    public void handleSeanceEvent(String message) {
        System.out.println("[ReservationService] Received seance Kafka event: " + message);
    }
}
