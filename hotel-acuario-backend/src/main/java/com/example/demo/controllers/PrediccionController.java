package com.example.demo.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@RestController
@RequestMapping("/api/prediccion")
@CrossOrigin(origins = "*")
public class PrediccionController {

    private final String URL_PYTHON = "http://localhost:8001/predecir";

    @PostMapping
    public ResponseEntity<?> predecirDemanda(@RequestBody Map<String, Object> datos) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            
            // Enviamos los datos tal cual nos llegan del frontend a Python
            ResponseEntity<Map> response = restTemplate.postForEntity(URL_PYTHON, datos, Map.class);
            
            return ResponseEntity.ok(response.getBody());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al conectar con IA: " + e.getMessage()));
        }
    }
}