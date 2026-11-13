package com.example.demo.models;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "Limpieza")
public class Limpieza {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer limpieza_id;
    private Integer habitacion_id;
    private String estado;
    private LocalDateTime fecha_alerta;
}
