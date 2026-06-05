package tn.esprit.filmi.salleservice.controllers;

import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.salleservice.dto.SalleDTO;
import tn.esprit.filmi.salleservice.services.SalleService;
import java.util.List;

@RestController
@RequestMapping("/salles")
public class SalleController {
    private final SalleService salleService;

    public SalleController(SalleService salleService) {
        this.salleService = salleService;
    }

    @GetMapping
    public List<SalleDTO> getAllSalles() {
        return salleService.getAllSalles();
    }

    @GetMapping("/{id}")
    public SalleDTO getSalleById(@PathVariable Integer id) {
        return salleService.getSalleById(id);
    }

    @PostMapping
    public SalleDTO createSalle(@RequestBody SalleDTO salleDTO) {
        return salleService.createSalle(salleDTO);
    }

    @PutMapping("/{id}")
    public SalleDTO updateSalle(@PathVariable Integer id, @RequestBody SalleDTO salleDTO) {
        return salleService.updateSalle(id, salleDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteSalle(@PathVariable Integer id) {
        salleService.deleteSalle(id);
    }

    @GetMapping("/{id}/occupation")
    public double getOccupancyRate(@PathVariable Integer id) {
        return salleService.getOccupancyRate(id);
    }

    @GetMapping("/disponibles")
    public List<SalleDTO> getAvailableSalles() {
        return salleService.getAvailableSalles();
    }
}
