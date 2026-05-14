package com.example.hospital_management_system.repository;



import com.example.hospital_management_system.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;



import java.util.Optional;


public interface PatientRepository extends JpaRepository<Patient, Long> {
    Optional<Patient> findByUserUsername(String username);



}
