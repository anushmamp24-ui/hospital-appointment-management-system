package com.example.hospital_management_system.dto;

public class PatientProfileResponse {


        private String name;
        private String email;
        private String phone;
        private String gender;
        private int age;

    public PatientProfileResponse() {
    }

    public PatientProfileResponse(String email, String name, String gender, String phone,int age) {
        this.email = email;
        this.name = name;
        this.gender = gender;
        this.phone = phone;
        this.age=age;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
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

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }
}
