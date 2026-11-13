package com.example.demo.repositories;
import com.example.demo.models.Huesped;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface HuespedRepository extends JpaRepository<Huesped, Integer> {
    Optional<Huesped> findByDni(String dni);
}
