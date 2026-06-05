package tn.esprit.filmi.reservationservice.config;

import org.springframework.amqp.core.*;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    public static final String EXCHANGE = "filmi.exchange";
    public static final String QUEUE = "reservation.queue";
    public static final String SEANCE_QUEUE = "seance.queue";
    public static final String ROUTING_CREATED = "reservation.created";
    public static final String ROUTING_CONFIRMED = "reservation.confirmed";
    public static final String ROUTING_CANCELLED = "reservation.cancelled";
    public static final String SEANCE_CREATED = "seance.created";
    public static final String SEANCE_UPDATED = "seance.updated";

    @Bean
    public Queue reservationQueue() {
        return new Queue(QUEUE, true);
    }

    @Bean
    public Queue seanceQueue() {
        return new Queue(SEANCE_QUEUE, true);
    }

    @Bean
    public DirectExchange reservationExchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Binding createdBinding(Queue reservationQueue, DirectExchange reservationExchange) {
        return BindingBuilder.bind(reservationQueue)
                .to(reservationExchange)
                .with(ROUTING_CREATED);
    }

    @Bean
    public Binding seanceCreatedBinding(Queue seanceQueue, DirectExchange reservationExchange) {
        return BindingBuilder.bind(seanceQueue)
                .to(reservationExchange)
                .with(SEANCE_CREATED);
    }

    @Bean
    public Binding seanceUpdatedBinding(Queue seanceQueue, DirectExchange reservationExchange) {
        return BindingBuilder.bind(seanceQueue)
                .to(reservationExchange)
                .with(SEANCE_UPDATED);
    }

    @Bean
    public Binding confirmedBinding(Queue reservationQueue, DirectExchange reservationExchange) {
        return BindingBuilder.bind(reservationQueue)
                .to(reservationExchange)
                .with(ROUTING_CONFIRMED);
    }

    @Bean
    public Binding cancelledBinding(Queue reservationQueue, DirectExchange reservationExchange) {
        return BindingBuilder.bind(reservationQueue)
                .to(reservationExchange)
                .with(ROUTING_CANCELLED);
    }
}