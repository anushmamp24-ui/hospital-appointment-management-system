import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import api from "../api/api";
import {
  Avatar,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Box,
  Link,
  Stack,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { username, password });

      const { token, role } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      if (role === "ADMIN") navigate("/admin");
      else if (role === "DOCTOR") navigate("/doctor");
      else navigate("/patient");
    } catch (err) {
      alert("Invalid username or password");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e3f2fd, #fce4ec)",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={10}
          sx={{
            p: 4,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
          }}
        >
          <Box display="flex" flexDirection="column" alignItems="center">
            <Avatar sx={{ bgcolor: "primary.main", mb: 2 }}>
              <LockOutlinedIcon />
            </Avatar>

            <Typography variant="h5" fontWeight="bold">
              Hospital Login
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Welcome back! Please login to continue
            </Typography>

            <Box component="form" onSubmit={handleLogin} sx={{ mt: 3 }}>
              <TextField
                fullWidth
                label="Username"
                margin="normal"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {/* Forgot Password */}
              <Box display="flex" justifyContent="flex-end" mt={1}>
                <Link
                  component={RouterLink}
                  to="/forgot-password"
                  variant="body2"
                  underline="hover"
                >
                  Forgot password?
                </Link>
              </Box>

              <Button
                fullWidth
                type="submit"
                variant="contained"
                sx={{
                  mt: 3,
                  py: 1.2,
                  fontWeight: "bold",
                  borderRadius: 2,
                  textTransform: "none",
                  "&:hover": {
                    transform: "scale(1.02)",
                  },
                }}
              >
                Login
              </Button>

              {/* Register Link */}
              <Stack direction="row" justifyContent="center" mt={3}>
                <Typography variant="body2">
                  Don’t have an account?{" "}
                  <Link
                    component={RouterLink}
                    to="/register/patient"
                    underline="hover"
                    fontWeight="bold"
                  >
                    Register
                  </Link>
                </Typography>
              </Stack>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;