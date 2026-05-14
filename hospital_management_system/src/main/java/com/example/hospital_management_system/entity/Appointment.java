package com.example.hospital_management_system.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    @JsonIgnoreProperties({
            "appointments",
            "user",
            "hibernateLazyInitializer",
            "handler"
    })
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "doctor_id")
    @JsonIgnoreProperties({
            "appointments",
            "user",
            "hibernateLazyInitializer",
            "handler"
    })
    private Doctor doctor;

    @ManyToOne
    @JoinColumn(name = "slot_id")
    @JsonIgnoreProperties({
            "appointments",
            "doctor",
            "hibernateLazyInitializer",
            "handler"
    })
    private DoctorSlot slot;

    private LocalDate appointmentDate;

    @Enumerated(EnumType.STRING)
    private AppointmentStatus status ;

    public Appointment() {
    }

    public Appointment(LocalDate appointmentDate, Doctor doctor, Long id, Patient patient, DoctorSlot slot) {
        this.appointmentDate = appointmentDate;
        this.doctor = doctor;
        this.id = id;
        this.patient = patient;
        this.slot = slot;
    }

    public void setAppointmentDate(LocalDate appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public void setSlot(DoctorSlot slot) {
        this.slot = slot;
    }

    public void setStatus(AppointmentStatus status) {
        this.status = status;
    }

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    public Long getId() {
        return id;
    }

    public Patient getPatient() {
        return patient;
    }

    public DoctorSlot getSlot() {
        return slot;
    }

    public AppointmentStatus getStatus() {
        return status;
    }
}
