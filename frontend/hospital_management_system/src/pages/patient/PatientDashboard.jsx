import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Stack
} from "@mui/material";

import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PersonIcon from "@mui/icons-material/Person";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import axios from "axios";

const PatientDashboard = () => {

  const navigate = useNavigate();

  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    fetchPatientProfile();
  }, []);

  const fetchPatientProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/patient/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPatientName(response.data.name);

    } catch (error) {

      console.error(
        "Error fetching patient profile",
        error
      );
    }
  };

  const dashboardCards = [
    {
      title: "My Profile",
      description:
        "View and update your personal details",
      buttonText: "View Profile",
      icon: <PersonIcon sx={{ fontSize: 35 }} />,
      color: "#1976d2",
      path: "/patient/profile"
    },
    {
      title: "Book Appointment",
      description:
        "Schedule appointments with doctors",
      buttonText: "Book Now",
      icon: (
        <EventAvailableIcon sx={{ fontSize: 35 }} />
      ),
      color: "#2e7d32",
      path: "/patient/book"
    },
    {
      title: "My Appointments",
      description:
        "Check upcoming and previous appointments",
      buttonText: "View Appointments",
      icon: (
        <LocalHospitalIcon sx={{ fontSize: 35 }} />
      ),
      color: "#d32f2f",
      path: "/patient/appointments"
    }
  ];

  return (
    <Box>

      {/* WELCOME SECTION */}
      <Box
        sx={{
          mb: 5,
          p: 4,
          borderRadius: 5,
          background:
            "linear-gradient(135deg, #1565c0, #42a5f5)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: 5
        }}
      >

        <Stack
          direction="row"
          spacing={3}
          alignItems="center"
        >

          <Avatar
            sx={{
              bgcolor: "white",
              color: "#1565c0",
              width: 75,
              height: 75
            }}
          >
            <PersonIcon sx={{ fontSize: 40 }} />
          </Avatar>

          <Box>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              Welcome, {patientName} 👋
            </Typography>

            <Typography
              variant="body1"
              sx={{
                opacity: 0.9,
                mt: 1
              }}
            >
              Manage your appointments and health
              records easily
            </Typography>

          </Box>

        </Stack>

      </Box>

      {/* DASHBOARD CARDS */}
      <Grid container spacing={4}>

        {dashboardCards.map((card, index) => (

          <Grid
            item
            xs={12}
            md={4}
            key={index}
          >

            <Card
              sx={{
                height: "100%",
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

                {/* ICON */}
                <Avatar
                  sx={{
                    bgcolor: card.color,
                    width: 65,
                    height: 65,
                    mb: 3
                  }}
                >
                  {card.icon}
                </Avatar>

                {/* TITLE */}
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={1}
                >
                  {card.title}
                </Typography>

                {/* DESCRIPTION */}
                <Typography
                  variant="body1"
                  color="text.secondary"
                  mb={4}
                >
                  {card.description}
                </Typography>

                {/* BUTTON */}
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() =>
                    navigate(card.path)
                  }
                  sx={{
                    bgcolor: card.color,
                    borderRadius: 3,
                    px: 3,
                    py: 1.2,
                    textTransform: "none",
                    fontWeight: "bold",

                    "&:hover": {
                      bgcolor: card.color
                    }
                  }}
                >
                  {card.buttonText}
                </Button>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
};

export default PatientDashboard;