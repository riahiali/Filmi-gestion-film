package tn.esprit.filmi.paiementservice.controllers;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.filmi.paiementservice.models.Paiement;
import tn.esprit.filmi.paiementservice.services.PaiementService;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/paiements")
public class PaiementController {
    private final PaiementService paiementService;

    public PaiementController(PaiementService paiementService) {
        this.paiementService = paiementService;
    }

    @PostMapping
    public Paiement createPaiement(@RequestBody Paiement paiement) {
        return paiementService.createPaiement(paiement);
    }

    @GetMapping
    public List<Paiement> getAllPaiements() {
        return paiementService.getAllPaiements();
    }

    @GetMapping("/{id}")
    public Paiement getPaiementById(@PathVariable Integer id) {
        return paiementService.getPaiementById(id);
    }

    @GetMapping("/{id}/facture")
    public ResponseEntity<byte[]> getFacture(@PathVariable Integer id) {
        byte[] pdf = paiementService.generateInvoice(id);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=facture_" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    @GetMapping("/statistics")
    public Map<String, Object> getStatistics() {
        return paiementService.getStatistics();
    }
}
