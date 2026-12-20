
package com.khairo.portfolio.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class ContactMessage {

    @NotBlank(message = "Nama tidak boleh kosong")
    private String nama;

    @NotBlank(message = "Email tidak boleh kosong")
    @Email(message = "Format email tidak valid")
    private String email;

    @NotBlank(message = "Pesan tidak boleh kosong")
    private String pesan;

    public ContactMessage() {
    }

    public ContactMessage(String nama, String email, String pesan) {
        this.nama = nama;
        this.email = email;
        this.pesan = pesan;
    }

    public String getNama() {
        return nama;
    }

    public String getEmail() {
        return email;
    }

    public String getPesan() {
        return pesan;
    }

    // Tambahkan tiga method ini
    public void setNama(String nama) {
        this.nama = nama;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setPesan(String pesan) {
        this.pesan = pesan;
    }
}

