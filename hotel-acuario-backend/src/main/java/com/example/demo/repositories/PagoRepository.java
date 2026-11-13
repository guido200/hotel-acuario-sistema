package com.example.demo.repositories;
import com.example.demo.models.Pago;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface PagoRepository extends JpaRepository<Pago, Integer> {
    @Query("SELECT p.metodo, SUM(p.monto) FROM Pago p GROUP BY p.metodo")
    List<Object[]> obtenerResumenCaja();
}
