package com.example.hospital_management_system.controller;

import com.example.hospital_management_system.entity.Appointment;
import com.example.hospital_management_system.service.AppointmentService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin("*")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    // BOOK APPOINTMENT
    @PostMapping("/book/{slotId}")
    public ResponseEntity<?> bookAppointment(
            @PathVariable Long slotId,
            Authentication authentication
    ) {

        try {

            String username = authentication.getName();

            appointmentService.book(slotId, username);

            return ResponseEntity.ok(
                    "Appointment Booked Successfully"
            );

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // PATIENT APPOINTMENTS
    @GetMapping("/my")
    public ResponseEntity<?> getMyAppointments(
            Authentication authentication
    ) {

        try {

            String username = authentication.getName();

            List<Appointment> appointments =
                    appointmentService
                            .getMyAppointments(username);

            return ResponseEntity.ok(appointments);

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }


}