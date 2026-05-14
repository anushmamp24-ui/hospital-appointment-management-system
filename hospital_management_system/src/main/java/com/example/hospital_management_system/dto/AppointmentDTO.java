package com.example.hospital_management_system.dto;

import java.time.LocalDate;

public class AppointmentDTO {

    private Long id;
    private String patientName;
    private String phone;
    private String timeSlot;
    private LocalDate date;
    private String status;

    public AppointmentDTO(Long id, String patientName, String phone,
                          String timeSlot, LocalDate date, String status) {
        this.id = id;
        this.patientName = patientName;
        this.phone = phone;
        this.timeSlot = timeSlot;
        this.date = date;
        this.status = status;
    }

    public AppointmentDTO() {
    }

    public AppointmentDTO(LocalDate date, Long id, String patientName, String phone, String status, String timeSlot) {
        this.date = date;
        this.id = id;
        this.patientName = patientName;
        this.phone = phone;
        this.status = status;
        this.timeSlot = timeSlot;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getTimeSlot() {
        return timeSlot;
    }

    public void setTimeSlot(String timeSlot) {
        this.timeSlot = timeSlot;
    }
}
