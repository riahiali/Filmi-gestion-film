package tn.esprit.filmi.filmi.services;

import org.springframework.stereotype.Service;
import tn.esprit.filmi.filmi.models.Film;
import tn.esprit.filmi.filmi.repository.FilmRepository;

import java.util.List;

@Service
public class FilmService {
    private FilmRepository filmRepository;
    public FilmService(FilmRepository filmRepository) {
        this.filmRepository = filmRepository;
    }

    public Film createFilm(Film film) {
        return filmRepository.save(film);
    }
    public List<Film> getAllFilms() {
        return filmRepository.findAll();
    }
    public Film getFilmById(int id) {
        return filmRepository.findById(id).orElse(null);
    }

    public Film updateFilm(int id, Film newFilm) {
        Film film = getFilmById(id);

        film.setTitle(newFilm.getTitle());
        film.setDescription(newFilm.getDescription());
        film.setDirector(newFilm.getDirector());
        film.setActors(newFilm.getActors());
        film.setReleaseYear(newFilm.getReleaseYear());
        film.setDurationFilm(newFilm.getDurationFilm());
        film.setLanguage(newFilm.getLanguage());
        film.setPosterUrl(newFilm.getPosterUrl());
        film.setCategoryId(newFilm.getCategoryId());
        return filmRepository.save(film);
    }

    public void deleteFilm(int id) {
        Film film = getFilmById(id);
        filmRepository.delete(film);
    }

    public List<Film> rechercheByLanguage(String language) {
        return filmRepository.findByLanguageContainingIgnoreCase(language);
    }

    public List<Film> rechercheByReleaseYear(Integer releaseYear) {
        return filmRepository.findByReleaseYear(releaseYear);
    }

    public List<Film> rechercheByTitle(String title) {
        return filmRepository.findByTitleContainingIgnoreCase(title);
    }

    public List<Film> rechercheByDirector(String director) {
        return filmRepository.findByDirectorContainingIgnoreCase(director);
    }
}

