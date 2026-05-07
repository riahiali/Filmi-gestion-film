package tn.esprit.filmi.filmi.controllers;


import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.filmi.clients.CategoryClient;
import tn.esprit.filmi.filmi.dto.CategoryDTO;
import tn.esprit.filmi.filmi.dto.FilmWithCategoryDTO;
import tn.esprit.filmi.filmi.models.Film;
import tn.esprit.filmi.filmi.services.FilmService;

import java.util.List;

@RestController
@RequestMapping("/films")
public class FilmController {

    private final FilmService filmService;
    private final CategoryClient categoryClient;

    public FilmController(FilmService filmService, CategoryClient categoryClient) {
        this.filmService = filmService;
        this.categoryClient = categoryClient;
    }

    @PostMapping
    public Film createFilm(@RequestBody Film film) {
        return filmService.createFilm(film);
    }
    @GetMapping
    public List<Film> getAllFilms() {
        return filmService.getAllFilms();
    }

    @GetMapping("/{id}")
    public Film getFilmById(@PathVariable int id) {
        return filmService.getFilmById(id);
    }

    @PutMapping("/{id}")
    public Film updateFilm(@PathVariable int id, @RequestBody Film film) {
        return filmService.updateFilm(id, film);
    }

    @DeleteMapping("/{id}")
    public String deleteFilm(@PathVariable int id) {
        filmService.deleteFilm(id);
        return "film deleted";
    }

    @GetMapping("/{id}/with-category")
    public FilmWithCategoryDTO getFilmWithCategory(@PathVariable int id) {
        Film film = filmService.getFilmById(id);
        CategoryDTO category = null;
        if (film.getCategoryId() != null) {
            category = categoryClient.getCategoryById(film.getCategoryId());
        }
        return new FilmWithCategoryDTO(film, category);
    }

    @GetMapping("/recherche/language")
    public List<Film> rechercheByLanguage(@RequestParam String language) {
        return filmService.rechercheByLanguage(language);
    }

    @GetMapping("/recherche/year")
    public List<Film> rechercheByReleaseYear(@RequestParam Integer releaseYear) {
        return filmService.rechercheByReleaseYear(releaseYear);
    }

    @GetMapping("/recherche/title")
    public List<Film> rechercheByTitle(@RequestParam String title) {
        return filmService.rechercheByTitle(title);
    }

    @GetMapping("/recherche/director")
    public List<Film> rechercheByDirector(@RequestParam String director) {
        return filmService.rechercheByDirector(director);
    }

}
