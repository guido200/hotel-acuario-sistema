package com.example.demo.controllers;

import com.example.demo.models.TipoHabitacion;
import com.example.demo.repositories.HabitacionRepository;
import com.example.demo.repositories.TipoHabitacionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tipos-habitacion")
@CrossOrigin(origins = "*")
public class TipoHabitacionController {

    @Autowired
    private TipoHabitacionRepository tipoHabitacionRepository;

    @Autowired
    private HabitacionRepository habitacionRepository;

    @GetMapping
    public List<TipoHabitacion> listarTodos() {
        return tipoHabitacionRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody Map<String, Object> payload) {
        try {
            TipoHabitacion tipo = new TipoHabitacion();
            tipo.setNombre((String) payload.get("nombre"));
            tipo.setPrecio(Double.valueOf(payload.get("precio").toString()));
            tipo.setDescripcion((String) payload.get("descripcion"));
            tipo.setActivo(true);
            tipoHabitacionRepository.save(tipo);
            return ResponseEntity.ok(Map.of("mensaje", "Tipo de habitación creado", "id", tipo.getTipo_id()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Integer id, @RequestBody TipoHabitacion tipoActualizado) {
        try {
            TipoHabitacion tipo = tipoHabitacionRepository.findById(id).orElseThrow();
            tipo.setNombre(tipoActualizado.getNombre());
            tipo.setPrecio(tipoActualizado.getPrecio());
            tipo.setDescripcion(tipoActualizado.getDescripcion());
            tipo.setActivo(tipoActualizado.getActivo());
            tipoHabitacionRepository.save(tipo);
            return ResponseEntity.ok(Map.of("mensaje", "Tipo actualizado correctamente"));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        try {
            if (!tipoHabitacionRepository.existsById(id)) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "El tipo no existe."));
            }
            
            // Ahora llamamos al método que crearemos en el repositorio
            long habitacionesAsociadas = habitacionRepository.contarPorTipoId(id);
            
            if (habitacionesAsociadas > 0) {
                return ResponseEntity.badRequest().body(Map.of("mensaje", "No se puede eliminar el tipo porque tiene " + habitacionesAsociadas + " habitaciones asociadas."));
            }

            tipoHabitacionRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("mensaje", "Tipo eliminado correctamente"));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Error al eliminar: " + e.getMessage()));
        }
    }
}