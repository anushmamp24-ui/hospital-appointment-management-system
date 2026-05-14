package com.example.hospital_management_system.dto;

public class PatientProfileDto {

    private String username;
    private String password;
    private String name;
    private String email;
    private String phone;
    private Integer age;
    private String gender;

    public PatientProfileDto() {
    }

    public PatientProfileDto(String username, String password, Integer age, String email, String gender, String name, String phone) {
        this.username = username;
        this.password = password;
        this.age = age;
        this.email = email;
        this.gender = gender;
        this.name = name;
        this.phone = phone;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
