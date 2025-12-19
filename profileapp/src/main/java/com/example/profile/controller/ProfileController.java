package com.example.profile.controller;

import com.example.profile.entity.Profile;
import com.example.profile.repository.ProfileRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/profiles")
@CrossOrigin
public class ProfileController {

    private final ProfileRepository repo;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public ProfileController(ProfileRepository repo) {
        this.repo = repo;
    }

   
    @GetMapping
    public List<Profile> all() {
        return repo.findAll();
    }

  
    @PostMapping(consumes = "multipart/form-data")
    public Profile create(
            @RequestParam String firstName,
            @RequestParam String lastName,
            @RequestParam String email,
            @RequestParam String phone,
            @RequestParam(required = false) MultipartFile image
    ) throws IOException {

        Profile p = new Profile();
        p.setFirstName(firstName);
        p.setLastName(lastName);
        p.setEmail(email);
        p.setPhone(phone);

        if (image != null && !image.isEmpty()) {
            Path uploadPath = Paths.get(uploadDir);
            Files.createDirectories(uploadPath);

            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
            Path filePath = uploadPath.resolve(fileName);

            image.transferTo(filePath.toFile());
            p.setImagePath(fileName);
        }

        return repo.save(p);
    }

   
    @PutMapping("/{id}")
    public ResponseEntity<Profile> update(
            @PathVariable Long id,
            @RequestBody Profile data
    ) {
        return repo.findById(id)
                .map(p -> {
                    p.setFirstName(data.getFirstName());
                    p.setLastName(data.getLastName());
                    p.setEmail(data.getEmail());
                    p.setPhone(data.getPhone());
                    return ResponseEntity.ok(repo.save(p));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {

        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repo.deleteById(id);
        return ResponseEntity.ok("Profile deleted successfully");
    }
}
