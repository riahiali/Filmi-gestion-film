package tn.esprit.filmi.filmi.controllers;


import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.filmi.clients.CategoryClient;
import tn.esprit.filmi.filmi.dto.CategoryDTO;
import tn.esprit.filmi.filmi.dto.FilmRequestDTO;
import tn.esprit.filmi.filmi.dto.FilmResponseDTO;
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
    public FilmResponseDTO createFilm(@Valid @RequestBody FilmRequestDTO film) {
        return filmService.createFilm(film);
    }
    @GetMapping
    public List<FilmResponseDTO> getAllFilms() {
        return filmService.getAllFilms();
    }

    @GetMapping("/{id}")
    public FilmResponseDTO getFilmById(@PathVariable int id) {
        return filmService.getFilmById(id);
    }

    @PutMapping("/{id}")
    public FilmResponseDTO updateFilm(@PathVariable int id, @Valid @RequestBody FilmRequestDTO film) {
        return filmService.updateFilm(id, film);
    }

    @DeleteMapping("/{id}")
    public String deleteFilm(@PathVariable int id) {
        filmService.deleteFilm(id);
        return "film deleted";
    }

    @GetMapping("/{id}/with-category")
    public FilmWithCategoryDTO getFilmWithCategory(@PathVariable int id) {
        FilmResponseDTO filmResponse = filmService.getFilmById(id);
        CategoryDTO category = null;
        if (filmResponse.getCategorieId() != null) {
            category = categoryClient.getCategoryById(filmResponse.getCategorieId());
        }
        Film film = new Film();
        film.setId(filmResponse.getId());
        film.setTitre(filmResponse.getTitre());
        film.setDescription(filmResponse.getDescription());
        film.setDuree(filmResponse.getDuree());
        film.setAffiche(filmResponse.getAffiche());
        film.setDateSortie(filmResponse.getDateSortie());
        film.setCategorieId(filmResponse.getCategorieId());
        film.setNoteMoyenne(filmResponse.getNoteMoyenne());
        return new FilmWithCategoryDTO(film, category);
    }

    @GetMapping("/category/{id}")
    public List<FilmResponseDTO> getFilmsByCategory(@PathVariable Integer id) {
        return filmService.getFilmsByCategory(id);
    }

    @GetMapping("/top-reserved")
    public List<FilmResponseDTO> getTopReserved() {
        return filmService.getTopReservedFilms();
    }

}
