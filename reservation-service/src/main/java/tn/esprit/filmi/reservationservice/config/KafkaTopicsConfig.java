package tn.esprit.filmi.reservationservice.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicsConfig {
    public static final String RESERVATION_EVENTS = "filmi.reservation.events";
    public static final String SEANCE_EVENTS = "filmi.seance.events";

    @Bean
    public NewTopic reservationEventsTopic() {
        return TopicBuilder.name(RESERVATION_EVENTS).partitions(1).replicas(1).build();
    }

    @Bean
    public NewTopic seanceEventsTopic() {
        return TopicBuilder.name(SEANCE_EVENTS).partitions(1).replicas(1).build();
    }
}
