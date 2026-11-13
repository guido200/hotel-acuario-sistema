package com.example.demo.controllers;

import com.example.demo.models.Limpieza;
import com.example.demo.models.Reserva;
import com.example.demo.repositories.HabitacionRepository;
import com.example.demo.repositories.LimpiezaRepository;
import com.example.demo.repositories.ReservaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled; // <-- Importante
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/limpieza")
@CrossOrigin(origins = "*")
public class LimpiezaController {

    @Autowired private LimpiezaRepository limpiezaRepository;
    @Autowired private HabitacionRepository habitacionRepository;
    @Autowired private ReservaRepository reservaRepository;

    // --- AUTOMATIZACIÓN: Se ejecuta cada minuto ---
    @Scheduled(cron = "0 * * * * *") 
    public void generarAlertasAutomaticas() {
        LocalDateTime ahora = LocalDateTime.now();
        
        // Busca reservas cuya salida ya pasó y estén Confirmadas
        List<Reserva> reservasVencidas = reservaRepository.findAll().stream()
            .filter(r -> r.getFecha_salida().isBefore(ahora) && r.getEstado().equals("Confirmada"))
            .toList();

        for (Reserva r : reservasVencidas) {
            r.setEstado("Check-out");
            reservaRepository.save(r);
            
            // Pone el cuarto en limpieza
            habitacionRepository.actualizarEstado(r.getHabitacion().getHabitacion_id(), "Limpieza");
            
            // Crea la alerta en la base de datos
            Limpieza alerta = new Limpieza();
            alerta.setHabitacion_id(r.getHabitacion().getHabitacion_id());
            alerta.setEstado("Pendiente");
            alerta.setFecha_alerta(ahora);
            limpiezaRepository.save(alerta);
        }
    }

    // --- LISTAR PENDIENTES ---
    @GetMapping("/pendientes")
    public List<Limpieza> listarPendientes() {
        return limpiezaRepository.findAll().stream()
            .filter(l -> l.getEstado().equals("Pendiente")).toList();
    }

    // --- LISTAR HISTORIAL (COMPLETADOS) ---
    @GetMapping("/historial")
    public List<Limpieza> listarHistorial() {
        return limpiezaRepository.findAll().stream()
            .filter(l -> l.getEstado().equals("Completado")).toList();
    }

    // --- COMPLETAR LIMPIEZA ---
    @PutMapping("/completar/{habitacion_id}")
    public ResponseEntity<?> completarLimpieza(@PathVariable Integer habitacion_id) {
        List<Limpieza> alertas = limpiezaRepository.findAll();
        for (Limpieza l : alertas) {
            if (l.getHabitacion_id().equals(habitacion_id) && l.getEstado().equals("Pendiente")) {
                l.setEstado("Completado");
                limpiezaRepository.save(l);
            }
        }
        habitacionRepository.actualizarEstado(habitacion_id, "Disponible");
        return ResponseEntity.ok(Map.of("mensaje", "Limpieza completada"));
    }
}