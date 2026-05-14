import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import {
  Container,
  Paper,
  Box,
  TextField,
  Button,
  Typography,
  Avatar,
} from "@mui/material";
import LockResetIcon from "@mui/icons-material/LockReset";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/reset-password", {
        token: token,
        newPassword: password,
      });

      setMessage("Password reset successful! Redirecting...");
      
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setMessage("Invalid or expired token");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #ede7f6, #e3f2fd)",
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={10} sx={{ p: 4, borderRadius: 3 }}>
          <Box display="flex" flexDirection="column" alignItems="center">
            <Avatar sx={{ bgcolor: "secondary.main", mb: 2 }}>
              <LockResetIcon />
            </Avatar>

            <Typography variant="h5" fontWeight="bold">
              Reset Password
            </Typography>

            <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
              Enter your new password
            </Typography>

            <Box component="form" onSubmit={handleReset} sx={{ width: "100%" }}>
              <TextField
                fullWidth
                label="New Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                required
              />

              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                margin="normal"
                required
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                sx={{ mt: 2 }}
              >
                Reset Password
              </Button>
            </Box>

            {message && (
              <Typography sx={{ mt: 2 }} color="primary">
                {message}
              </Typography>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ResetPassword;