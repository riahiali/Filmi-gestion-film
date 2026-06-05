package tn.esprit.filmi.filmi.dto;

import tn.esprit.filmi.filmi.models.Film;

public class FilmMapper {
    public Film toEntity(FilmRequestDTO dto) {
        Film film = new Film();
        film.setTitre(dto.getTitre());
        film.setDescription(dto.getDescription());
        film.setDuree(dto.getDuree());
        film.setAffiche(dto.getAffiche());
        film.setDateSortie(dto.getDateSortie());
        film.setCategorieId(dto.getCategorieId());
        film.setNoteMoyenne(dto.getNoteMoyenne());
        return film;
    }

    public FilmResponseDTO toResponse(Film film) {
        FilmResponseDTO dto = new FilmResponseDTO();
        dto.setId(film.getId());
        dto.setTitre(film.getTitre());
        dto.setDescription(film.getDescription());
        dto.setDuree(film.getDuree());
        dto.setAffiche(film.getAffiche());
        dto.setDateSortie(film.getDateSortie());
        dto.setCategorieId(film.getCategorieId());
        dto.setNoteMoyenne(film.getNoteMoyenne());
        return dto;
    }
}
