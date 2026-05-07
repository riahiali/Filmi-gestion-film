package tn.esprit.filmi.filmi.config;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class CategoryEventListener {

    @RabbitListener(queues = RabbitMQConfig.CATEGORY_QUEUE)
    public void handleCategoryEvent(String message) {
        System.out.println("[FilmService] Received category event: " + message);
    }
}
