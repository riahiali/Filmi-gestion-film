package tn.esprit.filmi.salleservice.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {
    public static final String EXCHANGE = "filmi.exchange";
    public static final String SALLE_CREATED = "salle.created";
    public static final String SALLE_UPDATED = "salle.updated";
    public static final String SALLE_QUEUE = "salle.queue";

    @Bean
    public Queue salleQueue() {
        return new Queue(SALLE_QUEUE, true);
    }

    @Bean
    public DirectExchange exchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Binding createdBinding(Queue salleQueue, DirectExchange exchange) {
        return BindingBuilder.bind(salleQueue).to(exchange).with(SALLE_CREATED);
    }

    @Bean
    public Binding updatedBinding(Queue salleQueue, DirectExchange exchange) {
        return BindingBuilder.bind(salleQueue).to(exchange).with(SALLE_UPDATED);
    }
}
