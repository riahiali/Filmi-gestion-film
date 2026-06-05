package tn.esprit.filmi.seanceservice.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "film-service")
public interface FilmClient {
    @GetMapping("/films/{id}")
    Object getFilmById(@PathVariable Integer id);
}
