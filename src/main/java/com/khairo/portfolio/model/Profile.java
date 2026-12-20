
package com.khairo.portfolio.model;

public class Profile {

    private String nama;
    private String nim;
    private String programStudi;
    private String foto;
    private String deskripsi;
    private String pendidikan;

    public Profile() {
    }

    public Profile(String nama, String nim, String programStudi,
                   String foto, String deskripsi, String pendidikan) {
        this.nama = nama;
        this.nim = nim;
        this.programStudi = programStudi;
        this.foto = foto;
        this.deskripsi = deskripsi;
        this.pendidikan = pendidikan;
    }

    public String getNama() {
        return nama;
    }

    public String getNim() {
        return nim;
    }

    public String getProgramStudi() {
        return programStudi;
    }

    public String getFoto() {
        return foto;
    }

    public String getDeskripsi() {
        return deskripsi;
    }

    public String getPendidikan() {
        return pendidikan;
    }
}