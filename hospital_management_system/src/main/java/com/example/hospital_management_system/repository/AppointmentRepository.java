package com.example.hospital_management_system.repository;


import com.example.hospital_management_system.entity.AppointmentStatus;
import com.example.hospital_management_system.entity.Doctor;
import com.example.hospital_management_system.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.hospital_management_system.entity.Appointment;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatient(Patient patient);
    List<Appointment> findByDoctorId(Long doctorId);
    long countByDoctorId(Long doctorId);
    long countByDoctorIdAndStatus(Long doctorId, AppointmentStatus status);

    List<Appointment> findByDoctorIdAndAppointmentDate(Long doctorId, LocalDate date);

    List<Appointment> findByDoctorIdAndAppointmentDateBetween(
            Long doctorId,
            LocalDate start,
            LocalDate end
    );

    List<Appointment> findByAppointmentDate(LocalDate date);

    List<Appointment> findByAppointmentDateAfter(LocalDate date);

    List<Appointment> findByAppointmentDateBefore(LocalDate date);

    // All appointments

    List<Appointment> findByDoctor(Doctor doctor);

    // Today's appointments

    List<Appointment> findByDoctorAndAppointmentDate(
            Doctor doctor,
            LocalDate appointmentDate
    );

    // Upcoming appointments

    List<Appointment> findByDoctorAndAppointmentDateAfter(
            Doctor doctor,
            LocalDate appointmentDate
    );

    // Past appointments

    List<Appointment> findByDoctorAndAppointmentDateBefore(
            Doctor doctor,
            LocalDate appointmentDate
    );

}
