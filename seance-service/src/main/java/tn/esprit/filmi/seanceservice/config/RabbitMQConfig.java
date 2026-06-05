package tn.esprit.filmi.seanceservice.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {
    public static final String EXCHANGE = "filmi.exchange";
    public static final String SEANCE_CREATED = "seance.created";
    public static final String SEANCE_UPDATED = "seance.updated";
    public static final String SEANCE_QUEUE = "seance.queue";

    @Bean
    public Queue seanceQueue() {
        return new Queue(SEANCE_QUEUE, true);
    }

    @Bean
    public DirectExchange exchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Binding createdBinding(Queue seanceQueue, DirectExchange exchange) {
        return BindingBuilder.bind(seanceQueue).to(exchange).with(SEANCE_CREATED);
    }

    @Bean
    public Binding updatedBinding(Queue seanceQueue, DirectExchange exchange) {
        return BindingBuilder.bind(seanceQueue).to(exchange).with(SEANCE_UPDATED);
    }
}
