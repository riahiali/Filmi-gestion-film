package tn.esprit.filmi.filmi.models;
import jakarta.persistence.*;


@Entity
public class Film {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;

    private String description;

    private String director;

    private String actors;

    private Integer  releaseYear;

    private Integer durationFilm;

    private String language;

    private String posterUrl;

    private Integer categoryId;

    public Film() {}

    public Film(Integer id, String title, String description, String director, String actors, Integer releaseYear, Integer durationFilm, String language, String posterUrl, Integer categoryId) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.director = director;
        this.actors = actors;
        this.releaseYear = releaseYear;
        this.durationFilm = durationFilm;
        this.language = language;
        this.posterUrl = posterUrl;
        this.categoryId = categoryId;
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

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getId() {
        return id;
    }

    public Integer getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Integer categoryId) {
        this.categoryId = categoryId;
    }
}
