package com.example.hospital_management_system.controller;

import com.example.hospital_management_system.dto.DoctorRegisterDto;
import com.example.hospital_management_system.entity.Appointment;
import com.example.hospital_management_system.repository.AppointmentRepository;
import com.example.hospital_management_system.repository.DoctorRepository;
import com.example.hospital_management_system.repository.PatientRepository;
import com.example.hospital_management_system.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

    @Autowired
    private final AdminService adminService;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    public AdminController(
            AdminService adminService,
            DoctorRepository doctorRepository,
            PatientRepository patientRepository,
            AppointmentRepository appointmentRepository
    ) {

        this.adminService = adminService;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
    }

    // Register Doctor

    @PostMapping("/reg/doctor")
    public ResponseEntity<?> registerDoctor(
            @RequestBody DoctorRegisterDto dto
    ) {

        adminService.registerDoctor(dto);

        return ResponseEntity.ok("Doctor registered successfully");
    }

    // Dashboard Stats

    @GetMapping("/dashboard/stats")
    public Map<String, Long> getDashboardStats() {

        Map<String, Long> stats = new HashMap<>();

        stats.put("doctors", doctorRepository.count());
        stats.put("patients", patientRepository.count());
        stats.put("appointments", appointmentRepository.count());

        return stats;
    }

    @GetMapping("/doctors")
    public ResponseEntity<?> getAllDoctors() {

        return ResponseEntity.ok(
                adminService.getAllDoctors()
        );
    }

    @DeleteMapping("/doctor/{id}")
    public ResponseEntity<?> deleteDoctor(
            @PathVariable Long id) {

        adminService.deleteDoctor(id);

        return ResponseEntity.ok("Doctor deleted successfully");
    }

    @GetMapping("/patients")
    public ResponseEntity<?> getAllPatients() {

        return ResponseEntity.ok(adminService.getAllPatients());
    }
//Manage appoinmnets
    @GetMapping("/appointments")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(adminService.getAllAppointments());
    }

    @PutMapping("/appointments/cancel/{id}")
    public ResponseEntity<String> cancelAppointment(@PathVariable Long id) {

        adminService.cancelAppointment(id);

        return ResponseEntity.ok("Appointment cancelled successfully");
    }

    @PutMapping("/appointments/complete/{id}")
    public ResponseEntity<String> completeAppointment(@PathVariable Long id) {

        adminService.completeAppointment(id);

        return ResponseEntity.ok("Appointment completed successfully");
    }

    @GetMapping("/today")
    public List<Appointment> getTodayAppointments() {
        return appointmentRepository
                .findByAppointmentDate(LocalDate.now());
    }

    @GetMapping("/upcoming")
    public List<Appointment> getUpcomingAppointments() {
        return appointmentRepository
                .findByAppointmentDateAfter(LocalDate.now());
    }
    @GetMapping("/past")
    public List<Appointment> getPastAppointments() {
        return appointmentRepository
                .findByAppointmentDateBefore(LocalDate.now());
    }

}