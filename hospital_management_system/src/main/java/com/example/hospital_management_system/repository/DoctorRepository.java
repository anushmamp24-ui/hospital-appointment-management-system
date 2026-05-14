package com.example.hospital_management_system.repository;


import com.example.hospital_management_system.entity.Doctor;
import com.example.hospital_management_system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;


public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByUser(User user);
    List<Doctor> findByUserEnabledTrue();


}
