package tn.esprit.filmi.filmi.dto;

public class CategoryDTO {

    private Integer id;
    private String genre;

    public CategoryDTO() {}

    public CategoryDTO(Integer id, String genre) {
        this.id = id;
        this.genre = genre;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }
}
