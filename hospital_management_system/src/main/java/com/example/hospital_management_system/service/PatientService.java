package com.example.hospital_management_system.service;


import com.example.hospital_management_system.dto.PatientProfileDto;
import com.example.hospital_management_system.entity.Patient;
import com.example.hospital_management_system.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;




    @Service
    public class PatientService {

        @Autowired
        private final PatientRepository patientRepository;


        public PatientService(PatientRepository patientRepository) {
            this.patientRepository = patientRepository;
        }

        public PatientProfileDto getProfile(String username) {

            Patient patient = patientRepository.findByUserUsername(username)
                    .orElseThrow(() -> new RuntimeException("Patient not found"));

            PatientProfileDto dto = new PatientProfileDto();
            dto.setName(patient.getName());
            dto.setEmail(patient.getEmail());
            dto.setPhone(patient.getPhone());
            dto.setAge(patient.getAge());
            dto.setGender(patient.getGender());

            return dto;
        }

        public void updateProfile(String username, PatientProfileDto dto) {

            Patient patient = patientRepository.findByUserUsername(username)
                    .orElseThrow(() -> new RuntimeException("Patient not found"));

            patient.setName(dto.getName());
            patient.setEmail(dto.getEmail());
            patient.setPhone(dto.getPhone());
            patient.setAge(dto.getAge());
            patient.setGender(dto.getGender());

            patientRepository.save(patient);
        }
    }
