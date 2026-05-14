import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Tabs,
  Tab
} from "@mui/material";

import DoctorAppointments from "./DoctorAppointments";
import DoctorCalendar from "./DoctorCalendar";

const DoctorDashboard = () => {

  const [stats, setStats] = useState({});
  const [tab, setTab] = useState(0);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:8080/api/doctors/dashboard/first", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.log(err));
  }, [token]);

  return (
    <Box p={3}>

      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
         Dashboard
      </Typography>

      {/* STATS CARDS */}
      <Grid container spacing={2} mb={3}>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography color="text.secondary">
                Doctor Name
              </Typography>
              <Typography variant="h6">
                {stats.doctorName}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography color="text.secondary">
                Specialization
              </Typography>
              <Typography variant="h6">
                {stats.specialization}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, bgcolor: "#e3f2fd" }}>
            <CardContent>
              <Typography color="text.secondary">
                Total Appointments
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {stats.totalAppointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      {/* TABS */}
      <Card sx={{ borderRadius: 3 }}>
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          centered
        >
          <Tab label="Appointments" />
          <Tab label="Calendar" />
        </Tabs>

        <Box p={2}>

          {tab === 0 && <DoctorAppointments />}
          {tab === 1 && <DoctorCalendar />}

        </Box>

      </Card>

    </Box>
  );
};

export default DoctorDashboard;