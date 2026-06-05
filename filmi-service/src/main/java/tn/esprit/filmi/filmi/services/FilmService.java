package tn.esprit.filmi.filmi.services;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import tn.esprit.filmi.filmi.clients.CategoryClient;
import tn.esprit.filmi.filmi.clients.ReservationClient;
import tn.esprit.filmi.filmi.config.KafkaTopicsConfig;
import tn.esprit.filmi.filmi.config.RabbitMQConfig;
import tn.esprit.filmi.filmi.dto.FilmMapper;
import tn.esprit.filmi.filmi.dto.FilmRequestDTO;
import tn.esprit.filmi.filmi.dto.FilmResponseDTO;
import tn.esprit.filmi.filmi.exceptions.ResourceNotFoundException;
import tn.esprit.filmi.filmi.models.Film;
import tn.esprit.filmi.filmi.repository.FilmRepository;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class FilmService {
    private final FilmRepository filmRepository;
    private final CategoryClient categoryClient;
    private final ReservationClient reservationClient;
    private final RabbitTemplate rabbitTemplate;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final FilmMapper filmMapper = new FilmMapper();

    public FilmService(FilmRepository filmRepository, CategoryClient categoryClient, ReservationClient reservationClient, RabbitTemplate rabbitTemplate, KafkaTemplate<String, String> kafkaTemplate) {
        this.filmRepository = filmRepository;
        this.categoryClient = categoryClient;
        this.reservationClient = reservationClient;
        this.rabbitTemplate = rabbitTemplate;
        this.kafkaTemplate = kafkaTemplate;
    }

    public FilmResponseDTO createFilm(FilmRequestDTO request) {
        validateCategory(request.getCategorieId());
        Film film = filmMapper.toEntity(request);
        Film saved = filmRepository.save(film);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.FILM_CREATED, "Film created: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.FILM_EVENTS, "FILM_CREATED:" + saved.getId());
        return filmMapper.toResponse(saved);
    }

    public List<FilmResponseDTO> getAllFilms() {
        return filmRepository.findAll().stream().map(filmMapper::toResponse).toList();
    }

    public FilmResponseDTO getFilmById(int id) {
        Film film = filmRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Film not found"));
        return filmMapper.toResponse(film);
    }

    public FilmResponseDTO updateFilm(int id, FilmRequestDTO request) {
        validateCategory(request.getCategorieId());
        Film film = filmRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Film not found"));
        film.setTitre(request.getTitre());
        film.setDescription(request.getDescription());
        film.setDuree(request.getDuree());
        film.setAffiche(request.getAffiche());
        film.setDateSortie(request.getDateSortie());
        film.setCategorieId(request.getCategorieId());
        film.setNoteMoyenne(request.getNoteMoyenne());
        Film saved = filmRepository.save(film);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.FILM_UPDATED, "Film updated: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.FILM_EVENTS, "FILM_UPDATED:" + saved.getId());
        return filmMapper.toResponse(saved);
    }

    public void deleteFilm(int id) {
        Film film = filmRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Film not found"));
        filmRepository.delete(film);
        kafkaTemplate.send(KafkaTopicsConfig.FILM_EVENTS, "FILM_DELETED:" + id);
    }

    public List<FilmResponseDTO> getFilmsByCategory(Integer categorieId) {
        return filmRepository.findByCategorieId(categorieId).stream().map(filmMapper::toResponse).toList();
    }

    public List<FilmResponseDTO> getTopReservedFilms() {
        Map<Integer, Long> stats = reservationClient.getMostVisitedFilms();
        return stats.entrySet().stream()
                .sorted(Map.Entry.<Integer, Long>comparingByValue(Comparator.reverseOrder()))
                .map(entry -> filmRepository.findById(entry.getKey()).orElse(null))
                .filter(java.util.Objects::nonNull)
                .map(filmMapper::toResponse)
                .collect(Collectors.toList());
    }

    private void validateCategory(Integer categorieId) {
        if (categorieId == null) {
            throw new IllegalArgumentException("categorieId is required");
        }
        categoryClient.getCategoryById(categorieId);
    }
}
