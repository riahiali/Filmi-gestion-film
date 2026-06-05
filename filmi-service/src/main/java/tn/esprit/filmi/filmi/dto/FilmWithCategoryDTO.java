package tn.esprit.filmi.filmi.dto;

import tn.esprit.filmi.filmi.models.Film;

public class FilmWithCategoryDTO {

    private Integer id;
    private String titre;
    private String description;
    private Integer duree;
    private String affiche;
    private java.time.LocalDate dateSortie;
    private Integer categorieId;
    private Double noteMoyenne;
    private CategoryDTO category;

    public FilmWithCategoryDTO() {}

    public FilmWithCategoryDTO(Film film, CategoryDTO category) {
        this.id = film.getId();
        this.titre = film.getTitre();
        this.description = film.getDescription();
        this.duree = film.getDuree();
        this.affiche = film.getAffiche();
        this.dateSortie = film.getDateSortie();
        this.categorieId = film.getCategorieId();
        this.noteMoyenne = film.getNoteMoyenne();
        this.category = category;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getDuree() {
        return duree;
    }

    public void setDuree(Integer duree) {
        this.duree = duree;
    }

    public String getAffiche() {
        return affiche;
    }

    public void setAffiche(String affiche) {
        this.affiche = affiche;
    }

    public java.time.LocalDate getDateSortie() {
        return dateSortie;
    }

    public void setDateSortie(java.time.LocalDate dateSortie) {
        this.dateSortie = dateSortie;
    }

    public Integer getCategorieId() {
        return categorieId;
    }

    public void setCategorieId(Integer categorieId) {
        this.categorieId = categorieId;
    }

    public Double getNoteMoyenne() {
        return noteMoyenne;
    }

    public void setNoteMoyenne(Double noteMoyenne) {
        this.noteMoyenne = noteMoyenne;
    }

    public CategoryDTO getCategory() {
        return category;
    }

    public void setCategory(CategoryDTO category) {
        this.category = category;
    }
}
