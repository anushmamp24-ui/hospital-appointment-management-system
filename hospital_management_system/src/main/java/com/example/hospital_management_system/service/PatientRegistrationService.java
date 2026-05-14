package com.example.hospital_management_system.service;


import com.example.hospital_management_system.dto.PatientRegistration;
import com.example.hospital_management_system.entity.Patient;
import com.example.hospital_management_system.entity.Role;
import com.example.hospital_management_system.entity.User;
import com.example.hospital_management_system.repository.PatientRepository;
import com.example.hospital_management_system.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class PatientRegistrationService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public void registerPatient(PatientRegistration request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.PATIENT);

        userRepository.save(user);

        Patient patient = new Patient();
        patient.setUser(user);
        patient.setName(request.getName());
        patient.setEmail(request.getEmail());
        patient.setPhone(request.getPhone());
        patient.setAge(request.getAge());
        patient.setGender(request.getGender());


        patientRepository.save(patient);
    }
}
