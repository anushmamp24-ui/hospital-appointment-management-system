package com.example.hospital_management_system.dto;

import java.util.List;

public class DoctorDashboardDTO {


    private String doctorName;
    private String specialization;

    private long totalAppointments;
    private long todayAppointments;
    private long booked;
    private long completed;
    private long cancelled;

    private List<AppointmentDTO> todayList;
    private List<AppointmentDTO> upcomingList;

    public DoctorDashboardDTO() {
    }

    public DoctorDashboardDTO(long booked, long cancelled, long completed, String doctorName, String specialization, long todayAppointments, List<AppointmentDTO> todayList, long totalAppointments, List<AppointmentDTO> upcomingList) {
        this.booked = booked;
        this.cancelled = cancelled;
        this.completed = completed;
        this.doctorName = doctorName;
        this.specialization = specialization;
        this.todayAppointments = todayAppointments;
        this.todayList = todayList;
        this.totalAppointments = totalAppointments;
        this.upcomingList = upcomingList;
    }

    public long getBooked() {
        return booked;
    }

    public void setBooked(long booked) {
        this.booked = booked;
    }

    public long getCancelled() {
        return cancelled;
    }

    public void setCancelled(long cancelled) {
        this.cancelled = cancelled;
    }

    public long getCompleted() {
        return completed;
    }

    public void setCompleted(long completed) {
        this.completed = completed;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public long getTodayAppointments() {
        return todayAppointments;
    }

    public void setTodayAppointments(long todayAppointments) {
        this.todayAppointments = todayAppointments;
    }

    public List<AppointmentDTO> getTodayList() {
        return todayList;
    }

    public void setTodayList(List<AppointmentDTO> todayList) {
        this.todayList = todayList;
    }

    public long getTotalAppointments() {
        return totalAppointments;
    }

    public void setTotalAppointments(long totalAppointments) {
        this.totalAppointments = totalAppointments;
    }

    public List<AppointmentDTO> getUpcomingList() {
        return upcomingList;
    }

    public void setUpcomingList(List<AppointmentDTO> upcomingList) {
        this.upcomingList = upcomingList;
    }
}
