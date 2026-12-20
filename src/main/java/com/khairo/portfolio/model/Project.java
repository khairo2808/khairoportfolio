package com.khairo.portfolio.model;

import jakarta.validation.constraints.NotBlank;

public class Project {

    private int id;

    @NotBlank(message = "Judul tidak boleh kosong")
    private String judul;

    @NotBlank(message = "Deskripsi tidak boleh kosong")
    private String deskripsi;

    @NotBlank(message = "Teknologi tidak boleh kosong")
    private String teknologi;

    public Project() {
    }

    public Project(int id, String judul,
                   String deskripsi, String teknologi) {
        this.id = id;
        this.judul = judul;
        this.deskripsi = deskripsi;
        this.teknologi = teknologi;
    }

    public int getId() {
        return id;
    }

    public String getJudul() {
        return judul;
    }

    public String getDeskripsi() {
        return deskripsi;
    }

    public String getTeknologi() {
        return teknologi;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setJudul(String judul) {
        this.judul = judul;
    }

    public void setDeskripsi(String deskripsi) {
        this.deskripsi = deskripsi;
    }

    public void setTeknologi(String teknologi) {
        this.teknologi = teknologi;
    }
}