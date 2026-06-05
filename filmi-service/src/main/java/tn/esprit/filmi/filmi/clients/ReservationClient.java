package tn.esprit.filmi.filmi.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.Map;

@FeignClient(name = "reservation-service")
public interface ReservationClient {
    @GetMapping("/api/reservations/stats/mostVisitedFilms")
    Map<Integer, Long> getMostVisitedFilms();
}
