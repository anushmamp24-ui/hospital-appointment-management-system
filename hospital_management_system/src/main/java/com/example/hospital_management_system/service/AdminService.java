package com.example.hospital_management_system.service;

import com.example.hospital_management_system.dto.DoctorRegisterDto;
import com.example.hospital_management_system.entity.*;
import com.example.hospital_management_system.repository.AppointmentRepository;
import com.example.hospital_management_system.repository.DoctorRepository;
import com.example.hospital_management_system.repository.PatientRepository;
import com.example.hospital_management_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminService {
    @Autowired
    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;

    public AdminService(UserRepository userRepository,
                        DoctorRepository doctorRepository,
                        PasswordEncoder passwordEncoder,
                        PatientRepository patientRepository,
                        AppointmentRepository appointmentRepository) {
        this.userRepository = userRepository;
        this.doctorRepository = doctorRepository;
        this.passwordEncoder = passwordEncoder;
        this.patientRepository = patientRepository;
        this.appointmentRepository= appointmentRepository;
    }

    @Transactional
    public void registerDoctor(DoctorRegisterDto dto) {


        // 1️⃣ Create User (Login)
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole(Role.DOCTOR);

        userRepository.save(user);

        // 2️⃣ Create Doctor Profile
        Doctor doctor = new Doctor();
        doctor.setUser(user);
        doctor.setName(dto.getName());
        doctor.setSpecialization(dto.getSpecialization());
        doctor.setPhone(dto.getPhone());
        doctor.setEmail(dto.getEmail());
        doctor.setExperience(dto.getExperience());
//       doctorRepository.save(doctor);
        Doctor savedDoctor = doctorRepository.save(doctor);
        //System.out.println("Saved ID = " + savedDoctor.getId());
    }

    public List<Doctor> getAllDoctors() {

        return doctorRepository.findAll();
    }

    public void deleteDoctor(Long id) {

        Doctor doctor = doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        User user = doctor.getUser();

        user.setEnabled(false);

        userRepository.save(user);
    }
    // GET ALL PATIENTS

    public List<Patient> getAllPatients() {

        return patientRepository.findAll();
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public void cancelAppointment(Long id) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        appointment.setStatus(AppointmentStatus.CANCELLED);

        appointmentRepository.save(appointment);
    }

    public void completeAppointment(Long id) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        appointment.setStatus(AppointmentStatus.COMPLETED);

        appointmentRepository.save(appointment);
    }


}
