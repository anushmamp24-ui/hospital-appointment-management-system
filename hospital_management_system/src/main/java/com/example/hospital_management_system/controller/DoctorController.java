package com.example.hospital_management_system.controller;


import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.example.hospital_management_system.entity.Appointment;
import com.example.hospital_management_system.entity.AppointmentStatus;
import com.example.hospital_management_system.entity.User;
import com.example.hospital_management_system.repository.AppointmentRepository;
import com.example.hospital_management_system.repository.DoctorRepository;
import com.example.hospital_management_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.example.hospital_management_system.entity.Doctor;
import com.example.hospital_management_system.service.DoctorService;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin("*")
public class DoctorController {


    private final DoctorService service;
    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;

    public DoctorController(DoctorService service,UserRepository userRepository,DoctorRepository doctorRepository,AppointmentRepository appointmentRepository) {
        this.service = service;
        this.userRepository=userRepository;
        this.doctorRepository=doctorRepository;
        this.appointmentRepository=appointmentRepository;
    }

    @PostMapping
    public Doctor save(@RequestBody Doctor doctor) {
        return service.saveDoctor(doctor);
    }

    @GetMapping
    public List<Doctor> getAll() {
        return service.getAllDoctors();
    }

    @GetMapping("/dashboard/first")
    public ResponseEntity<?> dashboard(Authentication authentication) {
        return ResponseEntity.ok(service.getDashboard(authentication));
    }

    @GetMapping("/appointments")
    public ResponseEntity<?> getDoctorAppointments(Authentication authentication) {

        String username = authentication.getName();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Doctor doctor = doctorRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        List<Appointment> appointments =
                appointmentRepository.findByDoctorId(doctor.getId());

        return ResponseEntity.ok(appointments);
    }
    @PutMapping("/appointments/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam AppointmentStatus status,
            Authentication authentication) {

        String username = authentication.getName();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Doctor doctor = doctorRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        // SECURITY CHECK
        if (!appointment.getDoctor().getId().equals(doctor.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Not your appointment");
        }

        appointment.setStatus(status);

        appointmentRepository.save(appointment);

        return ResponseEntity.ok("Status updated");
    }

    // Today's Appointments

    @GetMapping("/appointments/today")
    public List<Appointment> getTodayAppointments(
            Authentication authentication
    ) {

        return service.getTodayAppointments(
                authentication.getName()
        );
    }

    // Upcoming Appointments

    @GetMapping("/appointments/upcoming")
    public List<Appointment> getUpcomingAppointments(
            Authentication authentication
    ) {

        return service.getUpcomingAppointments(
                authentication.getName()
        );
    }
    // Past Appointments

    @GetMapping("/appointments/past")
    public List<Appointment> getPastAppointments(
            Authentication authentication
    ) {

        return service.getPastAppointments(
                authentication.getName()
        );
    }
    @PutMapping("/appointments/{id}/complete")
    public ResponseEntity<String> completeAppointment(
            @PathVariable Long id
    ) {

        service.markAppointmentCompleted(id);

        return ResponseEntity.ok("Appointment completed successfully");
    }
}
