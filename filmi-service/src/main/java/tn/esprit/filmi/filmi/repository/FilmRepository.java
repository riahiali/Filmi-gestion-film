package tn.esprit.filmi.filmi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.filmi.filmi.models.Film;

import java.util.List;


@Repository
public interface FilmRepository extends JpaRepository<Film, Integer> {

    List<Film> findByLanguageContainingIgnoreCase(String language);

    List<Film> findByReleaseYear(Integer releaseYear);

    List<Film> findByTitleContainingIgnoreCase(String title);

    List<Film> findByDirectorContainingIgnoreCase(String director);
}
