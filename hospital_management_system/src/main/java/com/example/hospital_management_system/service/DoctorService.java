package com.example.hospital_management_system.service;



import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import com.example.hospital_management_system.dto.AppointmentDTO;
import com.example.hospital_management_system.dto.DoctorDashboardDTO;
import com.example.hospital_management_system.entity.Appointment;
import com.example.hospital_management_system.entity.AppointmentStatus;
import com.example.hospital_management_system.entity.User;
import com.example.hospital_management_system.repository.AppointmentRepository;
import com.example.hospital_management_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.example.hospital_management_system.entity.Doctor;
import com.example.hospital_management_system.repository.DoctorRepository;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository repository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private UserRepository userRepository;

    public Doctor saveDoctor(Doctor doctor) {
        return repository.save(doctor);
    }

    public List<Doctor> getAllDoctors() {
        return repository.findByUserEnabledTrue();
    }

    public DoctorDashboardDTO getDashboard(Authentication authentication) {

        String username = authentication.getName();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Doctor doctor = repository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        Long doctorId = doctor.getId();

        LocalDate today = LocalDate.now();
        LocalDate next7Days = today.plusDays(7);

        // stats
        long total = appointmentRepository.countByDoctorId(doctorId);
        long booked = appointmentRepository.countByDoctorIdAndStatus(doctorId, AppointmentStatus.BOOKED);
        long completed = appointmentRepository.countByDoctorIdAndStatus(doctorId, AppointmentStatus.COMPLETED);
        long cancelled = appointmentRepository.countByDoctorIdAndStatus(doctorId, AppointmentStatus.CANCELLED);

        // today appointments
        List<AppointmentDTO> todayList =
                appointmentRepository.findByDoctorIdAndAppointmentDate(doctorId, today)
                        .stream()
                        .map(this::mapToDTO)
                        .collect(Collectors.toList());

        // upcoming
        List<AppointmentDTO> upcomingList =
                appointmentRepository.findByDoctorIdAndAppointmentDateBetween(
                                doctorId, today.plusDays(1), next7Days)
                        .stream()
                        .map(this::mapToDTO)
                        .collect(Collectors.toList());

        DoctorDashboardDTO dto = new DoctorDashboardDTO();
        dto.setDoctorName(doctor.getName());
        dto.setSpecialization(doctor.getSpecialization());

        dto.setTotalAppointments(total);
        dto.setTodayAppointments(todayList.size());
        dto.setBooked(booked);
        dto.setCompleted(completed);
        dto.setCancelled(cancelled);

        dto.setTodayList(todayList);
        dto.setUpcomingList(upcomingList);

        return dto;
    }

    private AppointmentDTO mapToDTO(Appointment a) {
        return new AppointmentDTO(
                a.getId(),
                a.getPatient().getName(),
                a.getPatient().getPhone(),
                a.getSlot().getStartTime() + "-" + a.getSlot().getEndTime(),
                a.getAppointmentDate(),
                a.getStatus().name()
        );
    }
    // Today's Appointments

    public List<Appointment> getTodayAppointments(
            String username
    ) {

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Doctor doctor = repository
                .findByUser(user)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        return appointmentRepository
                .findByDoctorAndAppointmentDate(
                        doctor,
                        LocalDate.now()
                );
    }
    // Upcoming Appointments

    public List<Appointment> getUpcomingAppointments(
            String username
    ) {

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Doctor doctor = repository
                .findByUser(user)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        return appointmentRepository
                .findByDoctorAndAppointmentDateAfter(
                        doctor,
                        LocalDate.now()
                );
    }
    // Past Appointments

    public List<Appointment> getPastAppointments(
            String username
    ) {

        User user = userRepository
                .findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Doctor doctor = repository
                .findByUser(user)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found"));

        return appointmentRepository
                .findByDoctorAndAppointmentDateBefore(
                        doctor,
                        LocalDate.now()
                );
    }

    public void markAppointmentCompleted(Long appointmentId) {

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        // Prevent future appointments
        if (appointment.getAppointmentDate().isAfter(LocalDate.now())) {
            throw new RuntimeException("Future appointments cannot be completed");
        }

        appointment.setStatus(AppointmentStatus.COMPLETED);

        appointmentRepository.save(appointment);
    }
    }