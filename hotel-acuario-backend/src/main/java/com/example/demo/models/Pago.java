package com.example.demo.models;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "Pagos")
public class Pago {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer pago_id;
    private Integer reserva_id;
    private Double monto;
    private String metodo;
    private LocalDateTime fecha_pago;
}
