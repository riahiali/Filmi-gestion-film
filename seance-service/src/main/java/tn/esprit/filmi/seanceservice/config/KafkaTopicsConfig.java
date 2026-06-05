package tn.esprit.filmi.seanceservice.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicsConfig {
    public static final String SEANCE_EVENTS = "filmi.seance.events";
    public static final String FILM_EVENTS = "filmi.film.events";
    public static final String SALLE_EVENTS = "filmi.salle.events";

    @Bean
    public NewTopic seanceEventsTopic() {
        return TopicBuilder.name(SEANCE_EVENTS).partitions(1).replicas(1).build();
    }

    @Bean
    public NewTopic filmEventsTopic() {
        return TopicBuilder.name(FILM_EVENTS).partitions(1).replicas(1).build();
    }

    @Bean
    public NewTopic salleEventsTopic() {
        return TopicBuilder.name(SALLE_EVENTS).partitions(1).replicas(1).build();
    }
}
