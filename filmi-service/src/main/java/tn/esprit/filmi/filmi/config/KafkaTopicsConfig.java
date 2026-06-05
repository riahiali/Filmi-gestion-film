package tn.esprit.filmi.filmi.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaTopicsConfig {
    public static final String FILM_EVENTS = "filmi.film.events";
    public static final String CATEGORY_EVENTS = "filmi.category.events";

    @Bean
    public NewTopic filmEventsTopic() {
        return TopicBuilder.name(FILM_EVENTS).partitions(1).replicas(1).build();
    }

    @Bean
    public NewTopic categoryEventsTopic() {
        return TopicBuilder.name(CATEGORY_EVENTS).partitions(1).replicas(1).build();
    }
}
