import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Paper,
  Divider,
} from "@mui/material";

import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {

  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/admin/dashboard/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats({
        doctors: response.data.doctors,
        patients: response.data.patients,
        appointments: response.data.appointments,
      });

    } catch (error) {

      console.error(
        "Error fetching dashboard stats",
        error
      );
    }
  };

  const cards = [

    {
      title: "Total Doctors",
      value: stats.doctors,
      icon: <LocalHospitalIcon />,
      color: "#2563eb",
      bg: "#dbeafe",
    },

    {
      title: "Total Patients",
      value: stats.patients,
      icon: <PeopleIcon />,
      color: "#16a34a",
      bg: "#dcfce7",
    },

    {
      title: "Appointments",
      value: stats.appointments,
      icon: <EventAvailableIcon />,
      color: "#f59e0b",
      bg: "#fef3c7",
    },

  ];

  return (

    <Box>

      {/* TOP HEADER */}

      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 5,
          mb: 4,
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
          color: "white",
        }}
      >

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 2,
          }}
        >

          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              width: 60,
              height: 60,
            }}
          >
            <AdminPanelSettingsIcon sx={{ fontSize: 35 }} />
          </Avatar>

          <Box>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              Dashboard Overview
            </Typography>

           
          </Box>

        </Box>

      </Paper>

      {/* STAT CARDS */}

      <Grid container spacing={3}>

        {cards.map((card, index) => (

          <Grid item xs={12} md={4} key={index}>

            <Card
              sx={{
                borderRadius: 5,
                boxShadow: 3,
                transition: "0.3s",
                height: "100%",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6,
                },
              }}
            >

              <CardContent sx={{ p: 3 }}>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >

                  <Box>

                    <Typography
                      color="text.secondary"
                      fontWeight="500"
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      variant="h3"
                      fontWeight="bold"
                      sx={{ mt: 1 }}
                    >
                      {card.value}
                    </Typography>

                  </Box>

                  <Avatar
                    sx={{
                      bgcolor: card.bg,
                      color: card.color,
                      width: 65,
                      height: 65,
                    }}
                  >
                    {card.icon}
                  </Avatar>

                </Box>

              </CardContent>

            </Card>

          </Grid>

        ))}

    

      

        {/* ACTIVITY CARD */}

        <Grid item xs={12} md={5}>

          <Paper
            sx={{
              p: 4,
              borderRadius: 5,
              height: "100%",
            }}
          >

            <Typography
              variant="h6"
              fontWeight="bold"
              mb={3}
            >
              Hospital Activity
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Box
              sx={{
                textAlign: "center",
                mt: 4,
              }}
            >

              <Avatar
                sx={{
                  bgcolor: "#ede9fe",
                  color: "#7c3aed",
                  width: 80,
                  height: 80,
                  margin: "auto",
                  mb: 2,
                }}
              >
                <TrendingUpIcon sx={{ fontSize: 40 }} />
              </Avatar>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                {stats.appointments}
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mt: 1 }}
              >
                Total Appointments Managed
              </Typography>

            </Box>

          </Paper>

        </Grid>

      </Grid>

    </Box>
  );
};

export default AdminDashboard;