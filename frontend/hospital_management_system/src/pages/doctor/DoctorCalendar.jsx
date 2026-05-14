import { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Box, Typography } from "@mui/material";

const DoctorCalendar = () => {

  const [events, setEvents] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {

    fetch("http://localhost:8080/api/doctors/appointments", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {

        const mappedEvents = data.map(app => ({
          id: app.id,
          title: `${app.patient?.name} (${app.status})`,
          start: `${app.appointmentDate}T${app.appointmentTime}`,
          backgroundColor:
            app.status === "BOOKED"
              ? "#1976d2"
              : app.status === "COMPLETED"
                ? "#2e7d32"
                : "#d32f2f"
        }));

        setEvents(mappedEvents);
      });

  }, [token]);

  return (
    <Box p={3}>

      <Typography variant="h5" mb={2}>
        Appointment Calendar
      </Typography>

      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay"
        }}
        events={events}
        height="80vh"
      />

    </Box>
  );
};

export default DoctorCalendar;