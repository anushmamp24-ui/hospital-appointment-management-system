import {
  Box,
  Typography,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  Stack,
  Divider,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { useEffect, useState } from "react";
import axios from "axios";

const ManageAppointments = () => {

  const [appointments, setAppointments] = useState([]);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/admin/appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments(response.data);

    } catch (error) {
      console.error("Error fetching appointments", error);
    }
  };

  // TODAY DATE
  const today = new Date().toISOString().split("T")[0];

  // FILTERS
  const todayAppointments = appointments.filter(
    (a) => a.appointmentDate === today
  );

  const upcomingAppointments = appointments.filter(
    (a) => a.appointmentDate > today
  );

  const pastAppointments = appointments.filter(
    (a) => a.appointmentDate < today
  );

  const getAppointments = () => {

    if (tab === 0) return todayAppointments;

    if (tab === 1) return upcomingAppointments;

    return pastAppointments;
  };

  // STATUS COLOR
  const getStatusColor = (status) => {

    switch (status) {
      case "BOOKED":
        return "primary";

      case "COMPLETED":
        return "success";

      case "CANCELLED":
        return "error";

      default:
        return "default";
    }
  };

  return (
    <Box p={3}>

      {/* HEADER */}
      <Box
        sx={{
          mb: 4,
          p: 3,
          borderRadius: 4,
          background:
            "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
          color: "white",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Appointment Management
        </Typography>

        <Typography mt={1}>
          Manage today, upcoming and past appointments
        </Typography>
      </Box>

      {/* TABS */}
      <Box
        sx={{
          bgcolor: "white",
          borderRadius: 3,
          p: 1,
          mb: 4,
          boxShadow: 2,
        }}
      >
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          variant="fullWidth"
        >
          <Tab
            label={`Today (${todayAppointments.length})`}
          />

          <Tab
            label={`Upcoming (${upcomingAppointments.length})`}
          />

          <Tab
            label={`Past (${pastAppointments.length})`}
          />
        </Tabs>
      </Box>

      {/* APPOINTMENTS */}
      <Grid container spacing={3}>

        {getAppointments().map((appointment) => (

          <Grid item xs={12} md={6} lg={4} key={appointment.id}>

            <Card
              sx={{
                borderRadius: 4,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent>

                {/* PATIENT */}
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  mb={2}
                >
                  <Avatar
                    sx={{
                      bgcolor: "#1976d2",
                      width: 55,
                      height: 55,
                    }}
                  >
                    <PersonIcon />
                  </Avatar>

                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                    >
                      {appointment.patient?.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Patient
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ mb: 2 }} />

                {/* DOCTOR */}
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  mb={1.5}
                >
                  <MedicalServicesIcon color="primary" />

                  <Typography>
                    Dr. {appointment.doctor?.name}
                  </Typography>
                </Stack>

                {/* DATE */}
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  mb={1.5}
                >
                  <CalendarMonthIcon color="success" />

                  <Typography>
                    {appointment.appointmentDate}
                  </Typography>
                </Stack>

                {/* TIME */}
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  mb={2}
                >
                  <AccessTimeIcon color="warning" />

                  <Typography>
                    {appointment.slot?.startTime}
                  </Typography>
                </Stack>

                {/* STATUS */}
                <Chip
                  label={appointment.status}
                  color={getStatusColor(
                    appointment.status
                  )}
                  sx={{
                    fontWeight: "bold",
                    px: 1,
                  }}
                />

              </CardContent>
            </Card>

          </Grid>

        ))}

      </Grid>

      {/* EMPTY MESSAGE */}
      {getAppointments().length === 0 && (

        <Box
          textAlign="center"
          mt={6}
        >
          <Typography
            variant="h6"
            color="text.secondary"
          >
            No appointments found
          </Typography>
        </Box>

      )}

    </Box>
  );
};

export default ManageAppointments;