package tn.esprit.filmi.reservationservice.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.filmi.reservationservice.models.Reservation;
import java.util.List;
@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Integer> {
    List<Reservation> findByStatut(String statut);
    
    // Advanced Feature: Find all reservations for a specific film
    List<Reservation> findByFilmId(Integer filmId);

    List<Reservation> findBySpectateurId(Integer spectateurId);

    List<Reservation> findBySeanceId(Integer seanceId);
}
