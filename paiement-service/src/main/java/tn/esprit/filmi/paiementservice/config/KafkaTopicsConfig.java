package tn.esprit.filmi.paiementservice.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicsConfig {
    public static final String PAIEMENT_EVENTS = "filmi.paiement.events";
    public static final String RESERVATION_EVENTS = "filmi.reservation.events";

    @Bean
    public NewTopic paiementEventsTopic() {
        return TopicBuilder.name(PAIEMENT_EVENTS).partitions(1).replicas(1).build();
    }

    @Bean
    public NewTopic reservationEventsTopic() {
        return TopicBuilder.name(RESERVATION_EVENTS).partitions(1).replicas(1).build();
    }
}
