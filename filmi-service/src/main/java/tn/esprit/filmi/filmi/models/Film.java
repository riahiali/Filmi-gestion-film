package tn.esprit.filmi.filmi.models;
import jakarta.persistence.*;


@Entity
public class Film {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String titre;

    private String description;

    private Integer duree;

    private String affiche;

    private java.time.LocalDate dateSortie;

    private Integer categorieId;

    private Double noteMoyenne;

    public Film() {}

    public Film(Integer id, String titre, String description, Integer duree, String affiche, java.time.LocalDate dateSortie, Integer categorieId, Double noteMoyenne) {
        this.id = id;
        this.titre = titre;
        this.description = description;
        this.duree = duree;
        this.affiche = affiche;
        this.dateSortie = dateSortie;
        this.categorieId = categorieId;
        this.noteMoyenne = noteMoyenne;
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

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getId() {
        return id;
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
}
