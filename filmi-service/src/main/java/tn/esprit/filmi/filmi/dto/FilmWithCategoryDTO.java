package tn.esprit.filmi.filmi.dto;

import tn.esprit.filmi.filmi.models.Film;

public class FilmWithCategoryDTO {

    private Integer id;
    private String title;
    private String description;
    private String director;
    private String actors;
    private Integer releaseYear;
    private Integer durationFilm;
    private String language;
    private String posterUrl;
    private CategoryDTO category;

    public FilmWithCategoryDTO() {}

    public FilmWithCategoryDTO(Film film, CategoryDTO category) {
        this.id = film.getId();
        this.title = film.getTitle();
        this.description = film.getDescription();
        this.director = film.getDirector();
        this.actors = film.getActors();
        this.releaseYear = film.getReleaseYear();
        this.durationFilm = film.getDurationFilm();
        this.language = film.getLanguage();
        this.posterUrl = film.getPosterUrl();
        this.category = category;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDirector() {
        return director;
    }

    public void setDirector(String director) {
        this.director = director;
    }

    public String getActors() {
        return actors;
    }

    public void setActors(String actors) {
        this.actors = actors;
    }

    public Integer getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(Integer releaseYear) {
        this.releaseYear = releaseYear;
    }

    public Integer getDurationFilm() {
        return durationFilm;
    }

    public void setDurationFilm(Integer durationFilm) {
        this.durationFilm = durationFilm;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getPosterUrl() {
        return posterUrl;
    }

    public void setPosterUrl(String posterUrl) {
        this.posterUrl = posterUrl;
    }

    public CategoryDTO getCategory() {
        return category;
    }

    public void setCategory(CategoryDTO category) {
        this.category = category;
    }
}
