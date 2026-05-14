import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  Stack,
  Divider
} from "@mui/material";

import {
  CalendarMonth,
  AccessTime,
  LocalHospital,
  CheckCircle,
  Cancel
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import axios from "axios";

const MyAppointments = () => {

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/appointments/my",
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

      {/* HEADER */}
      <Box
        sx={{
          mb: 5,
          p: 4,
          borderRadius: 5,
          background:
            "linear-gradient(135deg, #1565c0, #42a5f5)",
          color: "white",
          boxShadow: 5
        }}
      >

        <Typography
          variant="h4"
          fontWeight="bold"
        >
          My Appointments
        </Typography>

        <Typography
          variant="body1"
          sx={{ mt: 1, opacity: 0.9 }}
        >
          View your booked, completed and cancelled
          appointments
        </Typography>

      </Box>

      {/* EMPTY STATE */}
      {appointments.length === 0 && (

        <Card
          sx={{
            borderRadius: 5,
            p: 5,
            textAlign: "center",
            boxShadow: 3
          }}
        >

          <Typography
            variant="h6"
            color="text.secondary"
          >
            No Appointments Found
          </Typography>

        </Card>

      )}

      {/* APPOINTMENT CARDS */}
      <Grid container spacing={4}>

        {appointments.map((appointment) => (

          <Grid
            item
            xs={12}
            md={6}
            lg={4}
            key={appointment.id}
          >

            <Card
              sx={{
                borderRadius: 5,
                boxShadow: 4,
                transition: "0.3s",

                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 8
                }
              }}
            >

              <CardContent sx={{ p: 4 }}>

                {/* TOP SECTION */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={3}
                >

                  <Avatar
                    sx={{
                      bgcolor: "#1976d2",
                      width: 60,
                      height: 60
                    }}
                  >
                    <LocalHospital
                      sx={{ fontSize: 32 }}
                    />
                  </Avatar>

                  <Chip
                    label={appointment.status}
                    color={getStatusColor(
                      appointment.status
                    )}
                    sx={{
                      fontWeight: "bold",
                      px: 1
                    }}
                    icon={
                      appointment.status ===
                      "COMPLETED" ? (
                        <CheckCircle />
                      ) : appointment.status ===
                        "CANCELLED" ? (
                        <Cancel />
                      ) : null
                    }
                  />

                </Stack>

                {/* DOCTOR */}
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={1}
                >
                  Dr. {appointment.doctor?.name}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  mb={3}
                >
                  {
                    appointment.doctor
                      ?.specialization
                  }
                </Typography>

                <Divider sx={{ mb: 3 }} />

                {/* DATE */}
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  mb={2}
                >

                  <CalendarMonth color="primary" />

                  <Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Appointment Date
                    </Typography>

                    <Typography
                      fontWeight="bold"
                    >
                      {
                        appointment.appointmentDate
                      }
                    </Typography>

                  </Box>

                </Stack>

                {/* TIME */}
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >

                  <AccessTime color="success" />

                  <Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Appointment Time
                    </Typography>

                    <Typography
                      fontWeight="bold"
                    >
                      {
                        appointment.slot
                          ?.startTime
                      }
                    </Typography>

                  </Box>

                </Stack>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
};

export default MyAppointments;