
package com.khairo.portfolio.controller;

import com.khairo.portfolio.model.Project;
import com.khairo.portfolio.model.ContactMessage;
import com.khairo.portfolio.service.PortfolioService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final PortfolioService portfolioService;

    public ApiController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    // 1. Menampilkan data profil
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        return ResponseEntity.ok(
                portfolioService.getProfile());
    }

    // 2. Menampilkan daftar keahlian
    @GetMapping("/skills")
    public ResponseEntity<?> getSkills() {
        return ResponseEntity.ok(
                portfolioService.getSkills());
    }

    // 3. Menampilkan semua proyek
    @GetMapping("/projects")
    public ResponseEntity<List<Project>> getProjects() {
        return ResponseEntity.ok(
                portfolioService.getProjects());
    }

    // 4. Menampilkan proyek berdasarkan ID
    @GetMapping("/projects/{id}")
    public ResponseEntity<?> getProjectById(
            @PathVariable int id) {

        return portfolioService.getProjectById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // 5. Menambahkan proyek baru
    @PostMapping("/projects")
    public ResponseEntity<?> addProject(
            @Valid @RequestBody Project project) {

        Project newProject =
                portfolioService.addProject(project);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(newProject);
    }

    // 6. Mengubah proyek
    @PutMapping("/projects/{id}")
    public ResponseEntity<?> updateProject(
            @PathVariable int id,
            @Valid @RequestBody Project project) {

        return portfolioService.updateProject(id, project)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // 7. Menghapus proyek
    @DeleteMapping("/projects/{id}")
    public ResponseEntity<Void> deleteProject(
            @PathVariable int id) {

        boolean deleted =
                portfolioService.deleteProject(id);

        if (deleted) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }

    // 8. Menerima pesan kontak
    @PostMapping("/contact")
    public ResponseEntity<?> addContact(
            @Valid @RequestBody ContactMessage message) {

        portfolioService.addContactMessage(message);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Pesan berhasil dikirim!");
    }
}
