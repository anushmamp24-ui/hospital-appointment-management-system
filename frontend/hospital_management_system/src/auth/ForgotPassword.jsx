import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Snackbar,
  Alert,
  IconButton
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import LockResetIcon from "@mui/icons-material/LockReset";
import axios from "axios";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = async () => {
    if (!username) {
      setMessage("Please enter username");
      setError(true);
      setOpen(true);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8080/auth/forgot-password",
        null,
        { params: { username } }
      );

      setMessage(res.data);
      setError(false);
      setOpen(true);
    } catch (err) {
      setMessage("Failed to send reset link");
      setError(true);
      setOpen(true);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)"
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 4,
          width: 380,
          borderRadius: 4,
          textAlign: "center",
          backdropFilter: "blur(10px)"
        }}
      >
        {/* ICON */}
        <LockResetIcon sx={{ fontSize: 50, color: "#764ba2", mb: 1 }} />

        {/* TITLE */}
        <Typography variant="h5" fontWeight="bold">
          Forgot Password
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={3}>
          Enter your username to receive reset link
        </Typography>

        {/* INPUT */}
        <TextField
          fullWidth
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          margin="normal"
        />

        {/* SEND BUTTON */}
        <Button
          fullWidth
          variant="contained"
          endIcon={<SendIcon />}
          onClick={handleSubmit}
          sx={{
            mt: 2,
            py: 1.2,
            borderRadius: 2,
            background: "linear-gradient(90deg, #667eea, #764ba2)"
          }}
        >
          Send Reset Link
        </Button>

        {/* BACK TO LOGIN */}
        <Button
          fullWidth
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/login")}
          sx={{ mt: 2, color: "#764ba2", fontWeight: "bold" }}
        >
          Back to Login
        </Button>
      </Paper>

      {/* SNACKBAR */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
      >
        <Alert
          severity={error ? "error" : "success"}
          variant="filled"
        >
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
}