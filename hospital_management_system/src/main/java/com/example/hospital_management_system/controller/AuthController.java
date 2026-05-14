package com.example.hospital_management_system.controller;

import com.example.hospital_management_system.dto.ForgotPasswordRequest;
import com.example.hospital_management_system.dto.PatientRegistration;
import com.example.hospital_management_system.dto.ResetPasswordRequest;
import com.example.hospital_management_system.entity.User;
import com.example.hospital_management_system.repository.UserRepository;
import com.example.hospital_management_system.security.JwtUtil;
import com.example.hospital_management_system.service.AuthService;
import com.example.hospital_management_system.service.PatientRegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.example.hospital_management_system.dto.LoginRequest;

import java.util.Map;

@RestController
@RequestMapping("/auth")

public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthService authService;

//    // REGISTER
//    @PostMapping("/reg")
//    public String register(@RequestBody User user) {
//        user.setPassword(passwordEncoder.encode(user.getPassword()));
//        userRepository.save(user);
//        return "User registered successfully";
//    }

    private final PatientRegistrationService registrationService;

    public AuthController(PatientRegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping("/register/patient")
    public ResponseEntity<String> registerPatient(
            @RequestBody PatientRegistration request) {

        registrationService.registerPatient(request);
        return ResponseEntity.ok("Patient registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtUtil.generateToken(
                user.getUsername(),
                user.getRole().name()
        );


        return ResponseEntity.ok(Map.of(
                "token", token,
                "role", user.getRole().name(),
                "username", user.getUsername()
        ));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        return ResponseEntity.ok(authService.generateResetToken(request.getUsername()));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody ResetPasswordRequest request) {
        return ResponseEntity.ok(
                authService.resetPassword(request.getToken(), request.getNewPassword())
        );
    }


}
