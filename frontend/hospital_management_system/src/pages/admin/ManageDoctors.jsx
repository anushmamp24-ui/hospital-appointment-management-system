import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  TextField,
  Button,
  Paper,
  Divider,
  InputAdornment,
} from "@mui/material";

import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BadgeIcon from "@mui/icons-material/Badge";
import WorkIcon from "@mui/icons-material/Work";
import LockIcon from "@mui/icons-material/Lock";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import AddCircleIcon from "@mui/icons-material/AddCircle";

import { useEffect, useState } from "react";
import axios from "axios";

const ManageDoctors = () => {

  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    password: "",
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/admin/doctors",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDoctors(response.data);

    } catch (error) {

      console.error(
        "Error fetching doctors",
        error
      );
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddDoctor = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:8080/api/admin/reg/doctor",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Doctor Added Successfully");

      setFormData({
        name: "",
        username: "",
        email: "",
        phone: "",
        specialization: "",
        experience: "",
        password: "",
      });

      fetchDoctors();

    } catch (error) {

      console.error(
        "Error adding doctor",
        error
      );

      alert("Failed to add doctor");
    }
  };

  const handleDeleteDoctor = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:8080/api/admin/doctor/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Doctor deleted successfully");

      fetchDoctors();

    } catch (error) {

      console.error(
        "Error deleting doctor",
        error
      );

      alert("Failed to delete doctor");
    }
  };

  return (

    <Box>

      {/* HEADER */}

      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 5,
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
          }}
        >

          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              width: 60,
              height: 60,
            }}
          >
            <MedicalServicesIcon sx={{ fontSize: 35 }} />
          </Avatar>

          <Box>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              Manage Doctors
            </Typography>

            <Typography sx={{ opacity: 0.9 }}>
              Add and manage hospital doctors
            </Typography>

          </Box>

        </Box>

      </Paper>

      {/* ADD DOCTOR FORM */}

      <Paper
        sx={{
          p: 4,
          mb: 5,
          borderRadius: 5,
          boxShadow: 3,
        }}
      >

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >

          <AddCircleIcon color="primary" />

          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Add New Doctor
          </Typography>

        </Box>

        <Divider sx={{ mb: 4 }} />

        <form onSubmit={handleAddDoctor}>

          <Grid container spacing={3}>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Doctor Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="email"
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Specialization"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MedicalServicesIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Experience (Years)"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <WorkIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="password"
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12}>

              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  borderRadius: 3,
                  px: 4,
                  py: 1.3,
                  textTransform: "none",
                  fontWeight: "bold",
                }}
              >
                Add Doctor
              </Button>

            </Grid>

          </Grid>

        </form>

      </Paper>

      {/* DOCTORS LIST */}

      <Grid container spacing={3}>

        {doctors.map((doctor) => (

          <Grid
            item
            xs={12}
            md={6}
            lg={4}
            key={doctor.id}
          >

            <Card
              sx={{
                borderRadius: 5,
                boxShadow: 3,
                height: "100%",
                transition: "0.3s",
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
                    alignItems: "center",
                    gap: 2,
                    mb: 3,
                  }}
                >

                  <Avatar
                    sx={{
                      bgcolor: "#2563eb",
                      width: 65,
                      height: 65,
                    }}
                  >
                    <LocalHospitalIcon sx={{ fontSize: 35 }} />
                  </Avatar>

                  <Box>

                    <Typography
                      variant="h6"
                      fontWeight="bold"
                    >
                      Dr. {doctor.name}
                    </Typography>

                    <Chip
                      label={doctor.specialization}
                      color="primary"
                      size="small"
                      sx={{ mt: 0.5 }}
                    />

                  </Box>

                </Box>

                <Divider sx={{ mb: 2 }} />

                <Typography sx={{ mb: 1.5 }}>
                  <strong>Username:</strong>{" "}
                  {doctor.user?.username}
                </Typography>

                <Typography sx={{ mb: 1.5 }}>
                  <strong>Email:</strong>{" "}
                  {doctor.email}
                </Typography>

                <Typography sx={{ mb: 1.5 }}>
                  <strong>Phone:</strong>{" "}
                  {doctor.phone}
                </Typography>

                <Typography sx={{ mb: 3 }}>
                  <strong>Experience:</strong>{" "}
                  {doctor.experience} Years
                </Typography>

                <Button
                  fullWidth
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() =>
                    handleDeleteDoctor(doctor.id)
                  }
                  sx={{
                    borderRadius: 3,
                    py: 1,
                    textTransform: "none",
                    fontWeight: "bold",
                  }}
                >
                  Delete Doctor
                </Button>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
};

export default ManageDoctors;