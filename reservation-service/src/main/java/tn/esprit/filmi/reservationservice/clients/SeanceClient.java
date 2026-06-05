package tn.esprit.filmi.reservationservice.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "seance-service")
public interface SeanceClient {
    @GetMapping("/seances/{id}")
    Object getSeanceById(@PathVariable Integer id);
}
