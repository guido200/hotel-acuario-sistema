package com.example.demo.controllers;

import com.example.demo.models.Habitacion;
import com.example.demo.models.Huesped;
import com.example.demo.models.Pago;
import com.example.demo.models.Reserva;
import com.example.demo.repositories.HabitacionRepository;
import com.example.demo.repositories.HuespedRepository;
import com.example.demo.repositories.PagoRepository;
import com.example.demo.repositories.ReservaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/reservas")
@CrossOrigin(origins = "*")
public class ReservaController {

    @Autowired private ReservaRepository reservaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private HuespedRepository huespedRepository;
    @Autowired private PagoRepository pagoRepository; // <-- Inyectamos el repositorio de Pagos

    @PostMapping
    public ResponseEntity<?> crearReserva(@RequestBody Map<String, Object> payload) {
        try {
            String dni = (String) payload.get("dni");
            Optional<Huesped> huespedExistente = huespedRepository.findByDni(dni);
            Huesped huesped;

            if (huespedExistente.isPresent()) {
                huesped = huespedExistente.get();
            } else {
                huesped = new Huesped();
                huesped.setDni(dni);
                huesped.setNombre((String) payload.get("nombre"));
                huesped.setApellido((String) payload.get("apellido"));
                huesped.setCelular((String) payload.get("celular"));
                huesped = huespedRepository.save(huesped);
            }

            Integer habitacionId = (Integer) payload.get("habitacionId");
            Habitacion habitacion = habitacionRepository.findById(habitacionId).orElseThrow();

            Reserva reserva = new Reserva();
            reserva.setHuesped(huesped);
            reserva.setHabitacion(habitacion);
            reserva.setFecha_entrada(LocalDateTime.parse((String) payload.get("fechaEntrada")));
            reserva.setFecha_salida(LocalDateTime.parse((String) payload.get("fechaSalida")));
            reserva.setTotal(Double.valueOf(payload.get("total").toString()));
            reserva.setEstado("Confirmada");
            reservaRepository.save(reserva);

            habitacionRepository.actualizarEstado(habitacionId, "Ocupada");

            // --- ¡AQUÍ GUARDAMOS EL PAGO AUTOMÁTICAMENTE! ---
            Pago pago = new Pago();
            pago.setReserva_id(reserva.getReserva_id());
            pago.setMonto(reserva.getTotal());
            pago.setMetodo((String) payload.get("metodoPago")); // Recibimos el método del frontend
            pago.setFecha_pago(LocalDateTime.now());
            pagoRepository.save(pago);

            return ResponseEntity.ok(Map.of("mensaje", "Reserva creada", "reserva_id", reserva.getReserva_id()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public List<Reserva> listarTodas() {
        return reservaRepository.findAll();
    }
}