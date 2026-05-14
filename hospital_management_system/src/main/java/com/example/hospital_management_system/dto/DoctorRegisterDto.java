package com.example.hospital_management_system.dto;

public class DoctorRegisterDto {

    private String username;
    private String password;

    private String name;
    private String specialization;
    private String phone;
    private String email;
    private Integer experience;

    public DoctorRegisterDto() {
    }

    public DoctorRegisterDto(String email, Integer experience, String name, String password, String phone, String specialization, String username) {
        this.email = email;
        this.experience = experience;
        this.name = name;
        this.password = password;
        this.phone = phone;
        this.specialization = specialization;
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getExperience() {
        return experience;
    }

    public void setExperience(Integer experience) {
        this.experience = experience;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
