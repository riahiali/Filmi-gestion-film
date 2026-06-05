package tn.esprit.filmi.paiementservice.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {
    public static final String EXCHANGE = "filmi.exchange";
    public static final String PAIEMENT_CREATED = "paiement.created";
    public static final String PAIEMENT_VALIDATED = "paiement.validated";
    public static final String PAIEMENT_QUEUE = "paiement.queue";
    public static final String RESERVATION_QUEUE = "reservation.queue";
    public static final String RESERVATION_CREATED = "reservation.created";

    @Bean
    public Queue paiementQueue() {
        return new Queue(PAIEMENT_QUEUE, true);
    }

    @Bean
    public Queue reservationQueue() {
        return new Queue(RESERVATION_QUEUE, true);
    }

    @Bean
    public DirectExchange exchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Binding paiementBinding(Queue paiementQueue, DirectExchange exchange) {
        return BindingBuilder.bind(paiementQueue).to(exchange).with(PAIEMENT_CREATED);
    }

    @Bean
    public Binding reservationBinding(Queue reservationQueue, DirectExchange exchange) {
        return BindingBuilder.bind(reservationQueue).to(exchange).with(RESERVATION_CREATED);
    }
}
