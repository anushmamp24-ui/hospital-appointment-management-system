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
  Button,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import { useEffect, useState } from "react";

import axios from "axios";

const Appointments = () => {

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

  // Update Appointment Status

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://localhost:8080/api/doctors/appointments/${id}/status?status=${status}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchAppointments();

    } catch (error) {

      console.error(
        "Error updating appointment",
        error
      );
    }
  };

  // Today's Date

  const today =
    new Date().toISOString().split("T")[0];

  // Filter Appointments

  const todayAppointments =
    appointments.filter(
      (appointment) =>
        appointment.appointmentDate === today
    );

  const upcomingAppointments =
    appointments.filter(
      (appointment) =>
        appointment.appointmentDate > today
    );

  const pastAppointments =
    appointments.filter(
      (appointment) =>
        appointment.appointmentDate < today
    );

  // Handle Tabs

  const handleTabChange = (
    event,
    newValue
  ) => {

    setTabValue(newValue);
  };

  // Get Current Appointments

  const getAppointmentsData = () => {

    if (tabValue === 0) {
      return todayAppointments;
    }

    if (tabValue === 1) {
      return upcomingAppointments;
    }

    return pastAppointments;
  };

  // Status Chip Color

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

      <Grid
        container
        spacing={3}
        mb={4}
      >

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
          mb: 4,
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

      {/* Appointment Cards */}

      <Grid container spacing={3}>

        {getAppointmentsData().length > 0 ? (

          getAppointmentsData().map(
            (appointment) => (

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
                    boxShadow: 3,
                    transition: "0.3s",
                    height: "100%",
                    "&:hover": {
                      transform:
                        "translateY(-6px)",
                    },
                  }}
                >

                  <CardContent>

                    {/* Top */}

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent:
                          "space-between",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >

                      <Box
                        sx={{
                          display: "flex",
                          alignItems:
                            "center",
                          gap: 2,
                        }}
                      >

                        <Avatar
                          sx={{
                            bgcolor:
                              "#2563eb",
                            width: 54,
                            height: 54,
                          }}
                        >
                          <PersonIcon />
                        </Avatar>

                        <Box>

                          <Typography
                            variant="h6"
                            fontWeight="bold"
                          >
                            {
                              appointment
                                .patient
                                ?.name
                            }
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
                        label={
                          appointment.status
                        }
                        color={getStatusColor(
                          appointment.status
                        )}
                      />

                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Appointment Details */}

                    <Box
                      sx={{
                        display: "flex",
                        alignItems:
                          "center",
                        gap: 1,
                        mb: 1.5,
                      }}
                    >

                      <EventAvailableIcon
                        color="primary"
                        fontSize="small"
                      />

                      <Typography>
                        {
                          appointment.appointmentDate
                        }
                      </Typography>

                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems:
                          "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >

                      <AccessTimeIcon
                        color="action"
                        fontSize="small"
                      />

                      <Typography>
                        {
                          appointment
                            .slot
                            ?.startTime
                        }
                      </Typography>

                    </Box>

                    {/* Action Buttons */}

                    {appointment.status === "BOOKED" ? (

                      appointment.appointmentDate === today ? (

                        <Box
                          sx={{
                            display: "flex",
                            gap: 1,
                            mt: 3,
                          }}
                        >

                          <Button
                            variant="contained"
                            color="success"
                            fullWidth
                            onClick={() =>
                              updateStatus(
                                appointment.id,
                                "COMPLETED"
                              )
                            }
                          >
                            Complete
                          </Button>

                          <Button
                            variant="outlined"
                            color="error"
                            fullWidth
                            onClick={() =>
                              updateStatus(
                                appointment.id,
                                "CANCELLED"
                              )
                            }
                          >
                            Cancel
                          </Button>

                        </Box>

                      ) : (

                        <Box sx={{ mt: 3 }}>

                          <Button
                            variant="outlined"
                            color="error"
                            fullWidth
                            onClick={() =>
                              updateStatus(
                                appointment.id,
                                "CANCELLED"
                              )
                            }
                          >
                            Cancel Appointment
                          </Button>

                          <Typography
                            textAlign="center"
                            color="text.secondary"
                            sx={{ mt: 1 }}
                          >
                            Complete button available only on appointment day
                          </Typography>

                        </Box>

                      )

                    ) : (

                      <Box sx={{ mt: 3 }}>

                        <Typography
                          textAlign="center"
                          fontWeight="bold"
                          color={
                            appointment.status ===
                            "COMPLETED"
                              ? "success.main"
                              : "error.main"
                          }
                        >
                          Appointment{" "}
                          {
                            appointment.status
                          }
                        </Typography>

                      </Box>

                    )}

                  </CardContent>

                </Card>

              </Grid>

            )
          )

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

export default Appointments;