# Portofolio Web Berbasis Spring Boot (Tema Starfield)

Aplikasi web portofolio pribadi berbasis **Java Spring Boot** dengan template engine **Thymeleaf** dan **REST API** berformat JSON. Dibuat untuk memenuhi tugas mata kuliah **Pemrograman Terapan** di **Politeknik Kelapa Sawit Citra Widya Edukasi**.

## Identitas Mahasiswa
- **Nama:** Khairo Ummah Dalimunthe
- **NIM:** 202515032
- **Program Studi:** Teknologi Rekayasa Perangkat Lunak (D4)
- **Kampus:** Politeknik Kelapa Sawit Citra Widya Edukasi
- **Email:** khairoummh0828@gmail.com
- **GitHub:** https://github.com/khairo2808

## Fitur Utama
1. **Halaman Portofolio HTML (Thymeleaf):**
   - **Beranda / Hero:** Profil singkat, foto profil, bingkai bertema Starfield Twilight dengan animasi hujan bintang jatuh biru (Canvas HTML5) dan tombol **Jeda Bintang / Putar Bintang**.
   - **Tentang Saya & Riwayat Pendidikan:** Deskripsi perjalanan belajar, biodata akademik, dan riwayat pendidikan (`Politeknik Kelapa Sawit Citra Widya Edukasi`, `SMA Negeri 5 Tualang`, `SMP Negeri 1 Tualang`).
   - **Keahlian Teknis:** Daftar keahlian dengan indikator tingkat penguasaan 8 segmen dan tombol filter (`Semua`, `Menengah`, `Dasar`).
   - **Proyek Pilihan:** 6 proyek (termasuk *Sistem Pendataan Penjara*, *Sistem Informasi Peminjaman Ruangan dan Lapangan Kampus*, dan *SIKLAS Control Center (Web 3D)*) lengkap dengan modal **Detail Proyek**.
   - **Prestasi:** Juara 1 Lomba Essay Tenaco.
   - **Kontak:** Tautan Email, GitHub, dan formulir pengiriman pesan yang terhubung ke `POST /api/contact`.
2. **REST API JSON (`ApiController`):** Menyediakan akses data profil, keahlian, CRUD proyek, dan penerimaan pesan kontak dengan validasi input (`@NotBlank`, `@Email`).

## Teknologi yang Digunakan
- Java 17
- Spring Boot 4.2.0 (Maven)
- Spring Web (`spring-boot-starter-webmvc`)
- Thymeleaf (`spring-boot-starter-thymeleaf`)
- Validation (`spring-boot-starter-validation`)
- HTML5, CSS3, JavaScript (Vanilla & Canvas API)

## Struktur Proyek
```text
khairoportfolio/
├── pom.xml
├── mvnw / mvnw.cmd
├── README.md
└── src/
    ├── main/
    │   ├── java/com/khairo/portfolio/
    │   │   ├── KhairoportfolioApplication.java
    │   │   ├── controller/
    │   │   │   ├── PageController.java
    │   │   │   └── ApiController.java
    │   │   ├── model/
    │   │   │   ├── Profile.java
    │   │   │   ├── Skill.java
    │   │   │   ├── Project.java
    │   │   │   └── ContactMessage.java
    │   │   └── service/
    │   │       └── PortfolioService.java
    │   └── resources/
    │       ├── application.properties
    │       ├── static/
    │       │   ├── css/style.css
    │       │   ├── js/galaxy.js
    │       │   └── images/profile.jpg
    │       └── templates/
    │           └── index.html
    └── test/
        └── java/com/khairo/portfolio/
            └── KhairoportfolioApplicationTests.java
```

## Daftar Endpoint
| Metode | Endpoint | Fungsi | Status HTTP |
| --- | --- | --- | --- |
| `GET` | `/` | Menampilkan halaman HTML portofolio | `200` |
| `GET` | `/api/profile` | Menampilkan data profil | `200` |
| `GET` | `/api/skills` | Menampilkan daftar keahlian | `200` |
| `GET` | `/api/projects` | Menampilkan daftar proyek | `200` |
| `GET` | `/api/projects/{id}` | Menampilkan detail satu proyek | `200` / `404` |
| `POST` | `/api/projects` | Menambah proyek baru | `201` / `400` |
| `PUT` | `/api/projects/{id}` | Mengubah data proyek | `200` / `404` |
| `DELETE` | `/api/projects/{id}` | Menghapus proyek | `204` / `404` |
| `POST` | `/api/contact` | Menerima pesan dari formulir kontak | `201` / `400` |

## Cara Menjalankan Aplikasi
1. Pastikan **Java 17** atau lebih baru sudah terpasang (`java -version`).
2. Buka terminal di folder proyek `khairoportfolio/`.
3. Jalankan aplikasi menggunakan Maven Wrapper:
   - **Windows (PowerShell/CMD):**
     ```powershell
     .\mvnw.cmd spring-boot:run
     ```
   - **Linux/macOS:**
     ```bash
     ./mvnw spring-boot:run
     ```
4. Tunggu hingga muncul log `Started KhairoportfolioApplication` dan `Tomcat started on port 8080`.
5. Buka browser dan akses:
   ```text
   http://localhost:8080
   ```

## Contoh Pengujian Endpoint dengan HTTPie
Pastikan aplikasi sedang berjalan pada port `8080`, lalu jalankan:
```bash
http --print=hb GET :8080/
http GET :8080/api/profile
http GET :8080/api/skills
http GET :8080/api/projects
http GET :8080/api/projects/1
http POST :8080/api/projects judul="Sistem Absensi" deskripsi="Absensi berbasis web" teknologi="Spring Boot"
http PUT :8080/api/projects/1 judul="Judul Baru" deskripsi="Diperbarui" teknologi="Java"
http DELETE :8080/api/projects/1
http POST :8080/api/contact nama="Khairo Ummah Dalimunthe" email="khairoummh0828@gmail.com" pesan="Halo, ini pengujian endpoint kontak."
http GET :8080/api/projects/999
http POST :8080/api/contact nama="" email="salah" pesan=""
```

## Sumber & Pencantuman Bantuan
- **Font:** Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`).
- **Inspirasi Proyek:** Deskripsi proyek *SIKLAS Control Center* merujuk pada repositori https://github.com/maddz14/siklas-control-center.
- **Bantuan AI:** Pengembangan tampilan antarmuka tema Starfield (`index.html`, `style.css`, `galaxy.js`) dan penyusunan dokumentasi dibantu oleh asisten AI (Google Antigravity / Gemini) sebagai pendamping belajar; seluruh struktur backend, data pribadi, dan pemahaman kode dikelola oleh mahasiswa.
