package tn.esprit.filmi.paiementservice.config;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class ReservationEventListener {

    @RabbitListener(queues = RabbitMQConfig.RESERVATION_QUEUE)
    public void handleReservationRabbitEvent(String message) {
        System.out.println("[PaiementService] Received reservation RabbitMQ event: " + message);
    }

    @KafkaListener(topics = KafkaTopicsConfig.RESERVATION_EVENTS, groupId = "paiement-service")
    public void handleReservationEvent(String message) {
        System.out.println("[PaiementService] Received reservation Kafka event: " + message);
    }
}
