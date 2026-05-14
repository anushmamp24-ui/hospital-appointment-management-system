import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  Snackbar,
  Alert
} from "@mui/material";

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [slots, setSlots] = useState([]);

  // SNACKBAR STATE
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackSeverity, setSnackSeverity] = useState("success");

  const today = new Date().toISOString().split("T")[0];

  const next7Days = new Date();
  next7Days.setDate(next7Days.getDate() + 7);
  const maxDate = next7Days.toISOString().split("T")[0];

  const [date, setDate] = useState(today);
  const token = localStorage.getItem("token");

  const showSnack = (message, severity = "success") => {
    setSnackMessage(message);
    setSnackSeverity(severity);
    setSnackOpen(true);
  };

  useEffect(() => {
    fetch("http://localhost:8080/api/doctors", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setDoctors)
      .catch(() => showSnack("Failed to load doctors", "error"));
  }, []);

  const loadSlots = (doctorId, selectedDate = date) => {
    setSelectedDoctor(doctorId);

    fetch(
      `http://localhost:8080/api/patient/slots/${doctorId}?date=${selectedDate}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    )
      .then(res => res.json())
      .then(setSlots)
      .catch(() => showSnack("Failed to load slots", "error"));
  };

  const bookAppointment = (slotId) => {
    fetch(`http://localhost:8080/api/appointments/book/${slotId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(async (res) => {
        const text = await res.text();

        if (!res.ok) throw new Error(text);

        return text;
      })
      .then((msg) => {
        showSnack(msg, "success");

        // remove booked slot instantly
        setSlots((prev) => prev.filter((slot) => slot.id !== slotId));
      })
      .catch((err) => {
        showSnack(err.message, "error");
      });
  };

  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Book Appointment
      </Typography>

      {/* DATE */}
      <TextField
        type="date"
        fullWidth
        label="Select Date"
        InputLabelProps={{ shrink: true }}
        value={date}
        inputProps={{ min: today, max: maxDate }}
        sx={{ mb: 3 }}
        onChange={(e) => {
          setDate(e.target.value);
          if (selectedDoctor) {
            loadSlots(selectedDoctor, e.target.value);
          }
        }}
      />

      {/* DOCTOR */}
      <FormControl fullWidth sx={{ mb: 4 }}>
        <InputLabel>Select Doctor</InputLabel>
        <Select
          value={selectedDoctor}
          label="Select Doctor"
          onChange={(e) => loadSlots(e.target.value, date)}
        >
          {doctors.map((doctor) => (
            <MenuItem key={doctor.id} value={doctor.id}>
              Dr. {doctor.name} - {doctor.specialization}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* SLOTS */}
      <Grid container spacing={3}>
        {slots.map((slot) => (
          <Grid item xs={12} md={6} lg={4} key={slot.id}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  Dr. {slot.doctor?.name}
                </Typography>

                <Typography color="text.secondary">
                  {slot.doctor?.specialization}
                </Typography>

                <Typography sx={{ mt: 2 }}>
                  Date: {slot.slotDate}
                </Typography>

                <Typography>
                  Time: {slot.startTime} - {slot.endTime}
                </Typography>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 3 }}
                  onClick={() => bookAppointment(slot.id)}
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ✅ SNACKBAR POPUP */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackSeverity}
          variant="filled"
          onClose={() => setSnackOpen(false)}
        >
          {snackMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default BookAppointment;