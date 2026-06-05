package tn.esprit.filmi.seanceservice.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "salle-service")
public interface SalleClient {
    @GetMapping("/salles/{id}")
    Object getSalleById(@PathVariable Integer id);
}
