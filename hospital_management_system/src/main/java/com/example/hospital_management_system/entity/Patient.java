package com.example.hospital_management_system.entity;


import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;




@Entity
@Table(name = "patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    @JsonIgnore
    private User user;
    private String name;
    private int age;
    private String gender;
    private String phone;
    @Column(unique = true)
    private String email;




    public Patient() {
    }

    public Patient(int age, String email, String gender, Long id, String name, String phone, User user) {
        this.age = age;
        this.email = email;
        this.gender = gender;
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.user = user;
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

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}
