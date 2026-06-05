package tn.esprit.filmi.categoryservice.services;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;
import org.springframework.kafka.core.KafkaTemplate;
import tn.esprit.filmi.categoryservice.config.KafkaTopicsConfig;
import tn.esprit.filmi.categoryservice.config.RabbitMQConfig;
import tn.esprit.filmi.categoryservice.models.Category;
import tn.esprit.filmi.categoryservice.repository.CategoryRepository;
import tn.esprit.filmi.categoryservice.dto.CategoryDTO;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService {
    private final CategoryRepository categoryRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final RabbitTemplate rabbitTemplate;

    public CategoryService(CategoryRepository categoryRepository, KafkaTemplate<String, String> kafkaTemplate, RabbitTemplate rabbitTemplate) {
        this.categoryRepository = categoryRepository;
        this.kafkaTemplate = kafkaTemplate;
        this.rabbitTemplate = rabbitTemplate;
    }

    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public CategoryDTO getCategoryById(Integer id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        return mapToDTO(category);
    }

    public CategoryDTO createCategory(CategoryDTO categoryDTO) {
        Category category = Category.builder()
                .nom(categoryDTO.getNom())
                .description(categoryDTO.getDescription())
                .build();
        Category saved = categoryRepository.save(category);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.CATEGORY_CREATED, "Category created: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.CATEGORY_EVENTS, "CATEGORY_CREATED:" + saved.getId());
        return mapToDTO(saved);
    }

    public CategoryDTO updateCategory(Integer id, CategoryDTO categoryDTO) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        category.setNom(categoryDTO.getNom());
        category.setDescription(categoryDTO.getDescription());
        Category saved = categoryRepository.save(category);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.CATEGORY_UPDATED, "Category updated: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.CATEGORY_EVENTS, "CATEGORY_UPDATED:" + saved.getId());
        return mapToDTO(saved);
    }

    public void deleteCategory(Integer id) {
        categoryRepository.deleteById(id);
        kafkaTemplate.send(KafkaTopicsConfig.CATEGORY_EVENTS, "CATEGORY_DELETED:" + id);
    }

    private CategoryDTO mapToDTO(Category category) {
        return new CategoryDTO(category.getId(), category.getNom(), category.getDescription());
    }
}
