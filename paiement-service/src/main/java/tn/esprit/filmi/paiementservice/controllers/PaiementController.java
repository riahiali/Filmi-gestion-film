package main.java.tn.esprit.filmi.paiementservice.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;

@RestControllerl
@RequestMapping("/api/paiements")
public class PaiementController {

    @PostMapping
    public Map<String, Object> traiterPaiement(@RequestBody Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        response.put("statut", "PAYE");
        response.put("montant", data.get("montant"));
        response.put("transactionId", (int) (Math.random() * 10000));
        return response;
    }
}