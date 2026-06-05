package tn.esprit.filmi.categoryservice.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {
    public static final String EXCHANGE = "filmi.exchange";
    public static final String CATEGORY_QUEUE = "category.queue";
    public static final String CATEGORY_CREATED = "category.created";
    public static final String CATEGORY_UPDATED = "category.updated";

    @Bean
    public DirectExchange filmiExchange() {
        return new DirectExchange(EXCHANGE);
    }

    @Bean
    public Queue categoryQueue() {
        return new Queue(CATEGORY_QUEUE, true);
    }

    @Bean
    public Binding categoryCreatedBinding(Queue categoryQueue, DirectExchange filmiExchange) {
        return BindingBuilder.bind(categoryQueue).to(filmiExchange).with(CATEGORY_CREATED);
    }

    @Bean
    public Binding categoryUpdatedBinding(Queue categoryQueue, DirectExchange filmiExchange) {
        return BindingBuilder.bind(categoryQueue).to(filmiExchange).with(CATEGORY_UPDATED);
    }
}
