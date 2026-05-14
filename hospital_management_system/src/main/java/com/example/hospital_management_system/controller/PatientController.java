package com.example.hospital_management_system.controller;

import com.example.hospital_management_system.dto.PatientProfileDto;
import com.example.hospital_management_system.entity.DoctorSlot;
import com.example.hospital_management_system.service.DoctorSlotService;
import com.example.hospital_management_system.service.PatientService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/patient")
@CrossOrigin("*")
public class PatientController {

    private final PatientService patientService;
    private final DoctorSlotService doctorSlotService;

    public PatientController(
            PatientService patientService,
            DoctorSlotService doctorSlotService
    ) {
        this.patientService = patientService;
        this.doctorSlotService = doctorSlotService;
    }

    // GET PROFILE
    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(
            Authentication authentication
    ) {

        try {

            String username = authentication.getName();

            return ResponseEntity.ok(
                    patientService.getProfile(username)
            );

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // UPDATE PROFILE
    @PutMapping("/me")
    public ResponseEntity<?> updateProfile(
            Authentication authentication,
            @RequestBody PatientProfileDto dto
    ) {

        try {

            String username = authentication.getName();

            patientService.updateProfile(username, dto);

            return ResponseEntity.ok(
                    "Profile updated successfully"
            );

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // GET AVAILABLE SLOTS
    @GetMapping("/slots/{doctorId}")
    public ResponseEntity<?> getSlots(
            @PathVariable Long doctorId,
            @RequestParam LocalDate date
    ) {

        try {

            List<DoctorSlot> slots =
                    doctorSlotService.getAvailableSlots(
                            doctorId,
                            date
                    );

            return ResponseEntity.ok(slots);

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }
}