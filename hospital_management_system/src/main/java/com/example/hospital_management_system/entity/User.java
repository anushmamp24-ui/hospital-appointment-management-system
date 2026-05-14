package com.example.hospital_management_system.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(unique = true, nullable = false)
 private String username;

 @Column(nullable = false)
 private String password;


 @Enumerated(EnumType.STRING)
 @Column(nullable = false)
 private Role role;

 private boolean enabled = true;

 // 🔹 mappedBy → Patient owns the relation
 @OneToOne(mappedBy = "user")
 @JsonIgnore
 private Patient patient;

 @OneToOne(mappedBy = "user")
 @JsonIgnore
 private Doctor doctor;

 private String resetToken;

 private LocalDateTime tokenExpiry;

 public User() {
 }

 public User(Doctor doctor, boolean enabled, Long id, String password, Patient patient, String resetToken, Role role, LocalDateTime tokenExpiry, String username) {
  this.doctor = doctor;
  this.enabled = enabled;
  this.id = id;
  this.password = password;
  this.patient = patient;
  this.resetToken = resetToken;
  this.role = role;
  this.tokenExpiry = tokenExpiry;
  this.username = username;
 }

 public Doctor getDoctor() {
  return doctor;
 }

 public void setDoctor(Doctor doctor) {
  this.doctor = doctor;
 }

 public Patient getPatient() {
  return patient;
 }

 public void setPatient(Patient patient) {
  this.patient = patient;
 }

 public String getResetToken() {
  return resetToken;
 }

 public void setResetToken(String resetToken) {
  this.resetToken = resetToken;
 }

 public LocalDateTime getTokenExpiry() {
  return tokenExpiry;
 }

 public void setTokenExpiry(LocalDateTime tokenExpiry) {
  this.tokenExpiry = tokenExpiry;
 }

 public Long getId() {
  return id;
 }

 public void setId(Long id) {
  this.id = id;
 }

 public String getUsername() {
  return username;
 }

 public void setUsername(String username) {
  this.username = username;
 }

 public String getPassword() {
  return password;
 }

 public void setPassword(String password) {
  this.password = password;
 }

 public Role getRole() {
  return role;
 }

 public void setRole(Role role) {
  this.role = role;
 }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }
}
