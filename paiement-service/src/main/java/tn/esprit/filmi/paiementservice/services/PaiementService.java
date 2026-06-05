package tn.esprit.filmi.paiementservice.services;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import tn.esprit.filmi.paiementservice.config.KafkaTopicsConfig;
import tn.esprit.filmi.paiementservice.models.Paiement;
import tn.esprit.filmi.paiementservice.repository.PaiementRepository;
import tn.esprit.filmi.paiementservice.clients.ReservationClient;
import tn.esprit.filmi.paiementservice.config.RabbitMQConfig;
import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class PaiementService {
    private final PaiementRepository paiementRepository;
    private final ReservationClient reservationClient;
    private final RabbitTemplate rabbitTemplate;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public PaiementService(PaiementRepository paiementRepository, ReservationClient reservationClient, RabbitTemplate rabbitTemplate, KafkaTemplate<String, String> kafkaTemplate) {
        this.paiementRepository = paiementRepository;
        this.reservationClient = reservationClient;
        this.rabbitTemplate = rabbitTemplate;
        this.kafkaTemplate = kafkaTemplate;
    }

    public Paiement createPaiement(Paiement paiement) {
        reservationClient.getReservationById(paiement.getReservationId());
        paiement.setDatePaiement(LocalDateTime.now());
        paiement.setStatut("VALIDE");
        Paiement saved = paiementRepository.save(paiement);
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.PAIEMENT_CREATED, "Paiement created: " + saved.getId());
        rabbitTemplate.convertAndSend(RabbitMQConfig.EXCHANGE, RabbitMQConfig.PAIEMENT_VALIDATED, "Paiement validated: " + saved.getId());
        kafkaTemplate.send(KafkaTopicsConfig.PAIEMENT_EVENTS, "PAIEMENT_VALIDATED:" + saved.getId());
        return saved;
    }

    public List<Paiement> getAllPaiements() {
        return paiementRepository.findAll();
    }

    public Paiement getPaiementById(Integer id) {
        return paiementRepository.findById(id).orElseThrow(() -> new RuntimeException("Paiement not found"));
    }

    public byte[] generateInvoice(Integer id) {
        Paiement paiement = getPaiementById(id);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, out);
        document.open();
        
        Font fontTitle = FontFactory.getFont(FontFactory.HELVETICA_BOLD);
        fontTitle.setSize(18);
        Paragraph title = new Paragraph("FACTURE FILMI", fontTitle);
        title.setAlignment(Paragraph.ALIGN_CENTER);
        document.add(title);

        Paragraph info = new Paragraph("\nID Paiement: " + paiement.getId() +
                "\nID Réservation: " + paiement.getReservationId() +
                "\nMontant: " + paiement.getMontant() + " TND" +
                "\nMode de Paiement: " + paiement.getModePaiement() +
                "\nDate: " + paiement.getDatePaiement() +
                "\nStatut: " + paiement.getStatut());
        document.add(info);
        
        document.close();
        return out.toByteArray();
    }

    public Map<String, Object> getStatistics() {
        List<Paiement> paiements = paiementRepository.findAll();
        double totalRevenue = paiements.stream().mapToDouble(Paiement::getMontant).sum();
        long totalTransactions = paiements.size();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRevenue", totalRevenue);
        stats.put("totalTransactions", totalTransactions);
        return stats;
    }
}
