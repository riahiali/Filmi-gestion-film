package tn.esprit.filmi.seanceservice.controllers;

import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.seanceservice.dto.SeanceDTO;
import tn.esprit.filmi.seanceservice.services.SeanceService;
import java.util.List;

@RestController
@RequestMapping("/seances")
public class SeanceController {
    private final SeanceService seanceService;

    public SeanceController(SeanceService seanceService) {
        this.seanceService = seanceService;
    }

    @GetMapping
    public List<SeanceDTO> getAllSeances() {
        return seanceService.getAllSeances();
    }

    @GetMapping("/{id}")
    public SeanceDTO getSeanceById(@PathVariable Integer id) {
        return seanceService.getSeanceById(id);
    }

    @PostMapping
    public SeanceDTO createSeance(@RequestBody SeanceDTO seanceDTO) {
        return seanceService.createSeance(seanceDTO);
    }

    @PutMapping("/{id}")
    public SeanceDTO updateSeance(@PathVariable Integer id, @RequestBody SeanceDTO seanceDTO) {
        return seanceService.updateSeance(id, seanceDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteSeance(@PathVariable Integer id) {
        seanceService.deleteSeance(id);
    }

    @GetMapping("/upcoming")
    public List<SeanceDTO> getUpcomingSeances() {
        return seanceService.getUpcomingSeances();
    }

    @GetMapping("/revenue-estimation")
    public double getRevenueEstimation() {
        return seanceService.getRevenueEstimation();
    }
}
