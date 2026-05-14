package com.example.hospital_management_system.service;

import com.example.hospital_management_system.entity.*;
import com.example.hospital_management_system.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentService {

    private final DoctorSlotRepository slotRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    public AppointmentService(
            DoctorSlotRepository slotRepository,
            PatientRepository patientRepository,
            AppointmentRepository appointmentRepository) {

        this.slotRepository = slotRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
    }
    @Transactional
    public void book(Long slotId, String username) {

        DoctorSlot slot = slotRepository.findById(slotId)
                .orElseThrow(() -> new RuntimeException("Slot not found"));

        if (slot.isBooked()) {
            throw new RuntimeException("Slot already booked");
        }

        Patient patient = patientRepository.findByUserUsername(username)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(slot.getDoctor());
        appointment.setSlot(slot);
        appointment.setAppointmentDate(slot.getSlotDate());
        appointment.setStatus(AppointmentStatus.BOOKED);

        slot.setBooked(true);

        appointmentRepository.save(appointment);
        slotRepository.save(slot);
    }


    public List<Appointment> getMyAppointments(String email) {

        Patient patient = patientRepository.findByUserUsername(email)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        return appointmentRepository.findByPatient(patient);
    }
}
