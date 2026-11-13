package com.example.demo.controllers;

import com.example.demo.models.Pago;
import com.example.demo.repositories.PagoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pagos")
@CrossOrigin(origins = "*")
public class PagoController {

    @Autowired private PagoRepository pagoRepository;

    @PostMapping
    public ResponseEntity<?> registrarPago(@RequestBody Map<String, Object> payload) {
        try {
            Pago pago = new Pago();
            pago.setReserva_id((Integer) payload.get("reservaId"));
            pago.setMonto(Double.valueOf(payload.get("monto").toString()));
            pago.setMetodo((String) payload.get("metodo"));
            pago.setFecha_pago(LocalDateTime.now());
            pagoRepository.save(pago);
            return ResponseEntity.ok(Map.of("mensaje", "Pago registrado", "pago_id", pago.getPago_id()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public List<Pago> listarPagos() { return pagoRepository.findAll(); }

    @GetMapping("/resumen")
    public ResponseEntity<?> obtenerResumen() {
        List<Object[]> resultados = pagoRepository.obtenerResumenCaja();
        double efectivo = 0, transferencia = 0, total = 0;
        for (Object[] fila : resultados) {
            String metodo = (String) fila[0];
            Double monto = (Double) fila[1];
            if (metodo.equalsIgnoreCase("Efectivo")) efectivo += monto;
            else if (metodo.equalsIgnoreCase("Transferencia")) transferencia += monto;
            total += monto;
        }
        return ResponseEntity.ok(Map.of("efectivo", efectivo, "transferencia", transferencia, "total_en_caja", total));
    }
}
