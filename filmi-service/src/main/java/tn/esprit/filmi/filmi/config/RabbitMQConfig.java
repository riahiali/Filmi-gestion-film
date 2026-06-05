package tn.esprit.filmi.filmi.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {
    public static final String EXCHANGE = "filmi.exchange";
    public static final String FILM_QUEUE = "film.queue";
    public static final String CATEGORY_QUEUE = "category.queue";
    public static final String FILM_CREATED = "film.created";
    public static final String FILM_UPDATED = "film.updated";
    public static final String CATEGORY_CREATED = "category.created";

    @Bean
    public DirectExchange filmiExchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Queue filmQueue() {
        return new Queue(FILM_QUEUE, true);
    }

    @Bean
    public Queue categoryQueue() {
        return new Queue(CATEGORY_QUEUE, true);
    }

    @Bean
    public Binding filmCreatedBinding(Queue filmQueue, DirectExchange filmiExchange) {
        return BindingBuilder.bind(filmQueue).to(filmiExchange).with(FILM_CREATED);
    }

    @Bean
    public Binding filmUpdatedBinding(Queue filmQueue, DirectExchange filmiExchange) {
        return BindingBuilder.bind(filmQueue).to(filmiExchange).with(FILM_UPDATED);
    }

    @Bean
    public Binding categoryCreatedBinding(Queue categoryQueue, DirectExchange filmiExchange) {
        return BindingBuilder.bind(categoryQueue).to(filmiExchange).with(CATEGORY_CREATED);
    }
}
