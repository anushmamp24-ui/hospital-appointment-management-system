package com.example.hospital_management_system.repository;

import com.example.hospital_management_system.entity.DoctorSlot;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface DoctorSlotRepository extends JpaRepository<DoctorSlot, Long> {

    //  match entity field name
    List<DoctorSlot> findBySlotDate(LocalDate slotDate);

    //  available slots only
    List<DoctorSlot> findByIsBookedFalse();

    List<DoctorSlot> findByDoctorIdAndSlotDateAndIsBookedFalse(
            Long doctorId,
            LocalDate slotDate
    );
    List<DoctorSlot> findByDoctorIdAndSlotDate(
            Long doctorId,
            LocalDate slotDate
    );
}