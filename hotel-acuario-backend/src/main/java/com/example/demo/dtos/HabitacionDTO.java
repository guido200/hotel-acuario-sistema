package com.example.demo.dtos;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HabitacionDTO {
    private Integer habitacion_id;
    private String numero;
    private String estado;
    private String tipoNombre;
    private Double tipoPrecio;
}
