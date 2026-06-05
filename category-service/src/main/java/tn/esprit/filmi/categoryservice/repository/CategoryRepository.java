package tn.esprit.filmi.categoryservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.filmi.categoryservice.models.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Integer> {
}
