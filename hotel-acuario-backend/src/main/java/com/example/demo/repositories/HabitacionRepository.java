package com.example.demo.repositories;

import com.example.demo.dtos.HabitacionDTO;
import com.example.demo.models.Habitacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

public interface HabitacionRepository extends JpaRepository<Habitacion, Integer> {

    @Query("SELECT new com.example.demo.dtos.HabitacionDTO(h.habitacion_id, h.numero, h.estado, t.nombre, t.precio) " +
           "FROM Habitacion h LEFT JOIN h.tipoHabitacion t")
    List<HabitacionDTO> listarTodasConTipo();

    @Query("SELECT new com.example.demo.dtos.HabitacionDTO(h.habitacion_id, h.numero, h.estado, t.nombre, t.precio) " +
           "FROM Habitacion h JOIN h.tipoHabitacion t " +
           "WHERE h.estado = 'Disponible' AND h.habitacion_id NOT IN " +
           "(SELECT r.habitacion.habitacion_id FROM Reserva r WHERE " +
           "(r.fecha_entrada <= :fechaSalida AND r.fecha_salida >= :fechaEntrada))")
    List<HabitacionDTO> buscarDisponiblesPorFechas(
        @Param("fechaEntrada") LocalDateTime fechaEntrada, 
        @Param("fechaSalida") LocalDateTime salida
    );

    @Modifying
    @Transactional
    @Query("UPDATE Habitacion h SET h.estado = :estado WHERE h.habitacion_id = :id")
    void actualizarEstado(@Param("id") Integer id, @Param("estado") String estado);

    // ESTA ES LA CONSULTA CORRECTA
    @Query("SELECT COUNT(h) FROM Habitacion h WHERE h.tipoHabitacion.tipo_id = :tipoId")
    long contarPorTipoId(@Param("tipoId") Integer tipoId);
}