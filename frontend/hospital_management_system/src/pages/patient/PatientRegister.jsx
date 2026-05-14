import {
  TextField,
  Button,
  Container,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Paper,
  Box,
  Snackbar,
  Alert
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useState } from "react";
import { registerPatient } from "../../utils/authService1";
import { useNavigate } from "react-router-dom";

const PatientRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    gender: "",
    phone: "",
    age: ""
  });

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerPatient(formData);

      setMessage("Registration successful");
      setError(false);
      setOpen(true);

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.error(error);

      setError(true);
      setMessage(
        error.response?.status === 409
          ? "Username already exists"
          : "Registration failed"
      );
      setOpen(true);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        p: 2
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 4,
          width: 420,
          borderRadius: 4
        }}
      >
        {/* ICON + TITLE */}
        <Box textAlign="center" mb={2}>
          <PersonAddIcon sx={{ fontSize: 50, color: "#764ba2" }} />

          <Typography variant="h5" fontWeight="bold">
            Patient Registration
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Create your account to continue
          </Typography>
        </Box>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <TextField
            name="name"
            label="Name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            name="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            name="username"
            label="Username"
            value={formData.username}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            name="password"
            label="Password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Gender</InputLabel>
            <Select
              name="gender"
              value={formData.gender}
              label="Gender"
              onChange={handleChange}
            >
              <MenuItem value="">Select</MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>

          <TextField
            name="age"
            label="Age"
            value={formData.age}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            name="phone"
            label="Phone"
            value={formData.phone}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          {/* BUTTON */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              py: 1.2,
              borderRadius: 2,
              background: "linear-gradient(90deg, #667eea, #764ba2)"
            }}
          >
            Register
          </Button>

          {/* BACK BUTTON */}
          <Button
            fullWidth
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/login")}
            sx={{ mt: 2, color: "#764ba2", fontWeight: "bold" }}
          >
            Back to Login
          </Button>
        </form>
      </Paper>

      {/* SNACKBAR */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
      >
        <Alert severity={error ? "error" : "success"} variant="filled">
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PatientRegister;