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
  Divider,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import { useEffect, useState } from "react";
import axios from "axios";

const DoctorAppointments = () => {

  const [appointments, setAppointments] = useState([]);

  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {

    fetchAppointments();

  }, []);

  // Fetch Appointments

  const fetchAppointments = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/doctors/appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments(response.data);

    } catch (error) {

      console.error(
        "Error fetching appointments",
        error
      );
    }
  };

  // Today's Date

  const today = new Date().toISOString().split("T")[0];

  // Filter Appointments

  const todayAppointments = appointments.filter(
    (appointment) =>
      appointment.appointmentDate === today
  );

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      appointment.appointmentDate > today
  );

  const pastAppointments = appointments.filter(
    (appointment) =>
      appointment.appointmentDate < today
  );

  // Handle Tabs

  const handleTabChange = (event, newValue) => {

    setTabValue(newValue);
  };

  // Get Current Data

  const getAppointmentsData = () => {

    if (tabValue === 0) {
      return todayAppointments;
    }

    if (tabValue === 1) {
      return upcomingAppointments;
    }

    return pastAppointments;
  };

  // Status Color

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

    <Box>

      {/* Header */}

      <Box sx={{ mb: 4 }}>

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          My Appointments
        </Typography>

        <Typography color="text.secondary">
          Manage patient appointments
        </Typography>

      </Box>

      {/* Stats Cards */}

      <Grid container spacing={3} mb={4}>

        <Grid item xs={12} md={4}>

          <Card
            sx={{
              borderRadius: 4,
              boxShadow: 3,
            }}
          >

            <CardContent>

              <Typography color="text.secondary">
                Today's Appointments
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="primary"
              >
                {todayAppointments.length}
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid item xs={12} md={4}>

          <Card
            sx={{
              borderRadius: 4,
              boxShadow: 3,
            }}
          >

            <CardContent>

              <Typography color="text.secondary">
                Upcoming Appointments
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="warning.main"
              >
                {upcomingAppointments.length}
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid item xs={12} md={4}>

          <Card
            sx={{
              borderRadius: 4,
              boxShadow: 3,
            }}
          >

            <CardContent>

              <Typography color="text.secondary">
                Past Appointments
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="success.main"
              >
                {pastAppointments.length}
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>

      {/* Tabs */}

      <Card
        sx={{
          borderRadius: 4,
          boxShadow: 3,
          mb: 3,
        }}
      >

        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="fullWidth"
        >

          <Tab label="Today's Appointments" />

          <Tab label="Upcoming" />

          <Tab label="Past" />

        </Tabs>

      </Card>

      {/* Appointments List */}

      <Grid container spacing={3}>

        {getAppointmentsData().length > 0 ? (

          getAppointmentsData().map((appointment) => (

            <Grid
              item
              xs={12}
              md={6}
              lg={4}
              key={appointment.id}
            >

              <Card
                sx={{
                  borderRadius: 4,
                  boxShadow: 3,
                  transition: "0.3s",
                  height: "100%",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >

                <CardContent>

                  {/* Top */}

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >

                      <Avatar
                        sx={{
                          bgcolor: "#2563eb",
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

                    </Box>

                    <Chip
                      label={appointment.status}
                      color={getStatusColor(
                        appointment.status
                      )}
                    />

                  </Box>

                  <Divider sx={{ mb: 2 }} />

                  {/* Appointment Info */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >

                    <EventAvailableIcon
                      fontSize="small"
                      color="primary"
                    />

                    <Typography>
                      {appointment.appointmentDate}
                    </Typography>

                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >

                    <AccessTimeIcon
                      fontSize="small"
                      color="action"
                    />

                    <Typography>
                      {appointment.slot?.startTime}
                    </Typography>

                  </Box>

                </CardContent>

              </Card>

            </Grid>

          ))

        ) : (

          <Grid item xs={12}>

            <Card
              sx={{
                borderRadius: 4,
                boxShadow: 2,
              }}
            >

              <CardContent>

                <Typography
                  textAlign="center"
                  color="text.secondary"
                >
                  No appointments found
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        )}

      </Grid>

    </Box>
  );
};

export default DoctorAppointments;