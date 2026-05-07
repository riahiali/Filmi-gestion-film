package tn.esprit.filmi.filmi.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import tn.esprit.filmi.filmi.dto.CategoryDTO;

@FeignClient(name = "category-service")
public interface CategoryClient {

    @GetMapping("/categories/{id}")
    CategoryDTO getCategoryById(@PathVariable int id);
}
