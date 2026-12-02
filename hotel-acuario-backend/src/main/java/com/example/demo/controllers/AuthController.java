package com.example.demo.controllers;

import com.example.demo.models.JwtUtil;
import com.example.demo.models.Usuario;
import com.example.demo.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
// @CrossOrigin(origins = "*") // <-- ELIMINADO: CORS se maneja en SecurityConfig
public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        Optional<Usuario> usuario = usuarioRepository.findByUsername(username);

        if (usuario.isPresent() && usuario.get().getPassword().equals(password)) {
            String token = jwtUtil.generarToken(username);
            return ResponseEntity.ok(Map.of(
                "mensaje", "Login exitoso",
                "usuario", usuario.get().getNombre(),
                "token", token
            ));
        } else {
            return ResponseEntity.status(401).body(Map.of("error", "Credenciales incorrectas"));
        }
    }

    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody Map<String, String> payload) {
        try {
            String username = payload.get("username");
            String password = payload.get("password");
            String nombre = payload.get("nombre");
            String apellido = payload.get("apellido");

            // Verificar si el usuario ya existe
            if (usuarioRepository.findByUsername(username).isPresent()) {
                return ResponseEntity.badRequest().body(Map.of("error", "El usuario ya existe."));
            }

            Usuario nuevoUsuario = new Usuario();
            nuevoUsuario.setNombre(nombre);
            nuevoUsuario.setApellido(apellido);
            nuevoUsuario.setUsername(username);
            nuevoUsuario.setPassword(password); // En producción se encripta con BCrypt
            usuarioRepository.save(nuevoUsuario);

            return ResponseEntity.ok(Map.of("mensaje", "Usuario registrado exitosamente"));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Error al registrar: " + e.getMessage()));
        }
    }
}