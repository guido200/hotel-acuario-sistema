package com.example.demo.models;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "Habitaciones")
public class Habitacion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer habitacion_id;
    private String numero;
    private String estado; 

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "tipo_id", referencedColumnName = "tipo_id")
    private TipoHabitacion tipoHabitacion;
}
