package tn.esprit.filmi.filmi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.filmi.filmi.models.Film;

@Repository
public interface FilmRepository extends JpaRepository<Film, Integer> {
    java.util.List<Film> findByCategorieId(Integer categorieId);
}
