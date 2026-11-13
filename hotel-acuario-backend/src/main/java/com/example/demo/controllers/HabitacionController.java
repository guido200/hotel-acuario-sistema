package com.example.demo.controllers;

import com.example.demo.dtos.HabitacionDTO;
import com.example.demo.models.Habitacion;
import com.example.demo.models.TipoHabitacion;
import com.example.demo.repositories.HabitacionRepository;
import com.example.demo.repositories.TipoHabitacionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/habitaciones")
@CrossOrigin(origins = "*")
public class HabitacionController {

    @Autowired
    private HabitacionRepository habitacionRepository;
    @Autowired
    private TipoHabitacionRepository tipoHabitacionRepository;

    @GetMapping
    public List<HabitacionDTO> listarTodas() {
        return habitacionRepository.listarTodasConTipo();
    }

    @GetMapping("/disponibles")
    public ResponseEntity<List<HabitacionDTO>> listarDisponibles(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime entrada,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime salida) {
        return ResponseEntity.ok(habitacionRepository.buscarDisponiblesPorFechas(entrada, salida));
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Map<String, Object> payload) {
        try {
            Habitacion habitacion = new Habitacion();
            habitacion.setNumero((String) payload.get("numero"));
            habitacion.setEstado((String) payload.get("estado"));
            Map<String, Object> tipoMap = (Map<String, Object>) payload.get("tipoHabitacion");
            Integer tipoId = (Integer) tipoMap.get("tipo_id");
            TipoHabitacion tipo = tipoHabitacionRepository.findById(tipoId).orElseThrow();
            habitacion.setTipoHabitacion(tipo);
            habitacionRepository.save(habitacion);
            return ResponseEntity.ok(Map.of("mensaje", "Habitación creada", "id", habitacion.getHabitacion_id()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        try {
            habitacionRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("mensaje", "Habitación eliminada"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "No se puede eliminar por reservas asociadas."));
        }
    }
}
