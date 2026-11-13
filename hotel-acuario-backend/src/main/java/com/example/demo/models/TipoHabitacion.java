package com.example.demo.models;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "Tipos_Habitacion")
public class TipoHabitacion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer tipo_id;
    private String nombre;
    private Double precio;
    private String descripcion;
    private Boolean activo;
}
