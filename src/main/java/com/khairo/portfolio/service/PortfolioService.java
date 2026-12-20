
package com.khairo.portfolio.service;

import com.khairo.portfolio.model.Profile;
import com.khairo.portfolio.model.Skill;
import com.khairo.portfolio.model.Project;
import com.khairo.portfolio.model.ContactMessage;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class PortfolioService {

    // Data profil pribadi
    private final Profile profile = new Profile(
        "KHAIRO UMMAH DALIMUNTHE",
        "202515032",
        "Teknologi Rekayasa Perangkat Lunak (D4)",
        "profile.jpg",
        "Mahasiswa yang tertarik pada teknologi, pemrograman, dan pengembangan aplikasi.",
        "Politeknik Kelapa Sawit Citra Widya Edukasi"
    );

    // Data keahlian
    private final List<Skill> skills = new ArrayList<>(List.of(
        new Skill("Java", "Menengah"),
        new Skill("HTML & CSS", "Menengah"),
        new Skill("JavaScript", "Dasar"),
        new Skill("UI/UX Design", "Menengah"),
        new Skill("Spring Boot", "Dasar")
    ));

    // Data proyek
    private final List<Project> projects = new ArrayList<>(List.of(
        new Project(5, "Sistem Pendataan Penjara",
            "Aplikasi CRUD berbasis terminal (CLI) dengan perancangan GUI non-web (Kelompok 7, 2026) yang mencakup 4 modul utama: manajemen data narapidana, manajemen sel dan blok, log kunjungan tamu, serta jadwal pembinaan dan kegiatan.",
            "CRUD, Terminal / CLI, Desain GUI Desktop"),

        new Project(4, "Sistem Informasi Peminjaman Ruangan dan Lapangan Kampus",
            "Rancangan sistem peminjaman sarana kampus berbasis web/mobile (Kelompok 3, Pemrograman Database Laporan, 2026) dengan pengecekan jadwal real-time, alur persetujuan digital anti double booking, log pemakaian, serta perancangan ERD dan spesifikasi 14 tabel basis data relasional.",
            "Perancangan Sistem, ERD, Relational Database (MySQL), Web/Mobile"),

        new Project(6, "SIKLAS Control Center (Web 3D)",
            "Prototipe dashboard web 3D satu halaman untuk SIKLAS (Sistem Konversi Limbah Agro-Sawit), yaitu sistem budidaya Black Soldier Fly (BSF) guna mengolah limbah pabrik kelapa sawit. Menampilkan model 3D rak budidaya (GLB) secara interaktif dengan Three.js dan Draco decoder; seluruh data pada antarmuka bersifat simulasi.",
            "HTML, Three.js, GLB (3D Model), Draco Decoder"),

        new Project(1, "Website Portofolio",
            "Website untuk menampilkan profil dan hasil karya pribadi.",
            "Java, Spring Boot, Thymeleaf"),

        new Project(2, "UI/UX Aplikasi Perkebunan",
            "Desain aplikasi untuk membantu pengelolaan kegiatan perkebunan kelapa sawit.",
            "Figma, UI/UX Design"),

        new Project(3, "Sistem Inventaris Barang",
            "Aplikasi untuk mengelola data barang dan persediaan.",
            "Java, MySQL")
    ));

    // Data pesan kontak
    private final List<ContactMessage> messages = new ArrayList<>();

    // Mengambil profil
    public Profile getProfile() {
        return profile;
    }

    // Mengambil semua keahlian
    public List<Skill> getSkills() {
        return skills;
    }

    // Mengambil semua proyek
    public List<Project> getProjects() {
        return projects;
    }

    // Mengambil proyek berdasarkan ID
    public Optional<Project> getProjectById(int id) {
        return projects.stream()
                .filter(project -> project.getId() == id)
                .findFirst();
    }

    // Menambahkan proyek
    public Project addProject(Project project) {
        int newId = projects.stream()
                .mapToInt(Project::getId)
                .max()
                .orElse(0) + 1;

        project.setId(newId);
        projects.add(project);

        return project;
    }

    // Mengubah proyek
    public Optional<Project> updateProject(int id, Project updatedProject) {
        Optional<Project> existingProject = getProjectById(id);

        if (existingProject.isPresent()) {
            Project project = existingProject.get();

            project.setJudul(updatedProject.getJudul());
            project.setDeskripsi(updatedProject.getDeskripsi());
            project.setTeknologi(updatedProject.getTeknologi());

            return Optional.of(project);
        }

        return Optional.empty();
    }

    // Menghapus proyek
    public boolean deleteProject(int id) {
        return projects.removeIf(project -> project.getId() == id);
    }

    // Menyimpan pesan kontak
    public void addContactMessage(ContactMessage message) {
        messages.add(message);
    }
}
