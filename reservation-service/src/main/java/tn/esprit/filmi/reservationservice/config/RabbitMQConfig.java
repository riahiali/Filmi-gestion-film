package tn.esprit.filmi.reservationservice.config;

import org.springframework.amqp.core.*;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    public static final String QUEUE = "reservation-queue";
    public static final String EXCHANGE = "reservationExchange";
    public static final String ROUTING_KEY = "reservationRoutingKey";

    @Bean
    public Queue reservationQueue() {
        return new Queue(QUEUE, true);
    }

    @Bean
    public DirectExchange reservationExchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Binding binding(Queue reservationQueue, DirectExchange reservationExchange) {
        return BindingBuilder.bind(reservationQueue)
                .to(reservationExchange)
                .with(ROUTING_KEY);
    }
}