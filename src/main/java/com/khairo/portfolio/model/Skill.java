
package com.khairo.portfolio.model;

public class Skill {

    private String nama;
    private String tingkat;

    public Skill() {
    }

    public Skill(String nama, String tingkat) {
        this.nama = nama;
        this.tingkat = tingkat;
    }

    public String getNama() {
        return nama;
    }

    public String getTingkat() {
        return tingkat;
    }
}