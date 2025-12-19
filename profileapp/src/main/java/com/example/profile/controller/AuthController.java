package com.example.profile.controller;

import com.example.profile.entity.User;
import com.example.profile.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository) { this.userRepository = userRepository; }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User u) {
        if (userRepository.findByUsername(u.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username exists");
        }
        u.setPassword(passwordEncoder.encode(u.getPassword()));
        userRepository.save(u);
        return ResponseEntity.ok().body("Registered");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User u) {
        User existing = userRepository.findByUsername(u.getUsername()).orElse(null);
        if (existing == null) return ResponseEntity.status(401).body("Invalid");
        if (passwordEncoder.matches(u.getPassword(), existing.getPassword())) {
            return ResponseEntity.ok().body("OK");
        } else {
            return ResponseEntity.status(401).body("Invalid");
        }
    }
}
