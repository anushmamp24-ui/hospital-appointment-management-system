package com.example.hospital_management_system.service;

import com.example.hospital_management_system.entity.Doctor;
import com.example.hospital_management_system.entity.DoctorSlot;
import com.example.hospital_management_system.repository.DoctorRepository;
import com.example.hospital_management_system.repository.DoctorSlotRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class DoctorSlotService {

    private final DoctorSlotRepository slotRepository;
    private final DoctorRepository doctorRepository;

    public DoctorSlotService(
            DoctorSlotRepository slotRepository,
            DoctorRepository doctorRepository
    ) {
        this.slotRepository = slotRepository;
        this.doctorRepository = doctorRepository;
    }

    // GET AVAILABLE SLOTS
    public List<DoctorSlot> getAvailableSlots(
            Long doctorId,
            LocalDate date
    ) {

        //  ALLOW ONLY TODAY + NEXT 7 DAYS
        if (date.isBefore(LocalDate.now()) ||
                date.isAfter(LocalDate.now().plusDays(7))) {

            throw new RuntimeException(
                    "Booking allowed only for next 7 days"
            );
        }

        // CHECK EXISTING SLOTS
        List<DoctorSlot> existing =
                slotRepository
                        .findByDoctorIdAndSlotDateAndIsBookedFalse(
                                doctorId,
                                date
                        );

        // GENERATE SLOTS IF EMPTY
        if (existing.isEmpty()) {

            Doctor doctor = doctorRepository
                    .findById(doctorId)
                    .orElseThrow(() ->
                            new RuntimeException("Doctor not found"));

            generateSlots(
                    doctor,
                    date,
                    LocalTime.of(10, 0),
                    LocalTime.of(17, 0),
                    30
            );
        }

        return slotRepository
                .findByDoctorIdAndSlotDateAndIsBookedFalse(
                        doctorId,
                        date
                );
    }

    // GENERATE SLOTS
    public void generateSlots(
            Doctor doctor,
            LocalDate date,
            LocalTime start,
            LocalTime end,
            int durationMinutes
    ) {

        LocalTime time = start;

        while (
                time.plusMinutes(durationMinutes)
                        .isBefore(end.plusSeconds(1))
        ) {

            DoctorSlot slot = new DoctorSlot();

            slot.setDoctor(doctor);
            slot.setSlotDate(date);
            slot.setStartTime(time);
            slot.setEndTime(
                    time.plusMinutes(durationMinutes)
            );
            slot.setBooked(false);

            slotRepository.save(slot);

            time = time.plusMinutes(durationMinutes);
        }
    }
}