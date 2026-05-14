package com.example.hospital_management_system.dto;

public class PatientRegistration {

    private String username;
    private String password;

    private String name;
    private String email;
    private String phone;
    private Integer age;
    private String gender;
    private String address;

    public PatientRegistration() {
    }

    public PatientRegistration(String address, Integer age, String email, String fullName, String gender, String password, String phone, String username) {
        this.address = address;
        this.age = age;
        this.email = email;
        this.name = name;
        this.gender = gender;
        this.password = password;
        this.phone = phone;
        this.username = username;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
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

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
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

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
