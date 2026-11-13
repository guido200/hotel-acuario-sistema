package com.example.demo.models;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "Huespedes")
public class Huesped {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer huesped_id;
    private String nombre;
    private String apellido;
    private String dni;
    private String celular;
}
