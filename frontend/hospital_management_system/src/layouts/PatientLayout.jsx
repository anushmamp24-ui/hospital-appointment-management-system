import {
  Outlet,
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  Box,
  Button,
  Typography,
  Paper
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const PatientLayout = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");
  };

  const menuItems = [
    {
      text: "Dashboard",
      path: "/patient",
      icon: <DashboardIcon />
    },
    {
      text: "Profile",
      path: "/patient/profile",
      icon: <PersonIcon />
    },
    {
      text: "Book Appointment",
      path: "/patient/book",
      icon: <EventAvailableIcon />
    }
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f4f7fc"
      }}
    >

      {/* TOP NAVBAR */}
      <Paper
        elevation={3}
        sx={{
          px: 4,
          py: 2,
          borderRadius: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "linear-gradient(90deg, #1565c0, #42a5f5)"
        }}
      >

        {/* LOGO + TITLE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1
          }}
        >
          <LocalHospitalIcon
            sx={{
              color: "white",
              fontSize: 34
            }}
          />

          <Typography
            variant="h5"
            fontWeight="bold"
            color="white"
          >
            Patient Portal
          </Typography>
        </Box>

        {/* MENU */}
        <Box
          sx={{
            display: "flex",
            gap: 2
          }}
        >

          {menuItems.map((item) => (

            <Button
              key={item.text}
              component={Link}
              to={item.path}
              startIcon={item.icon}
              variant={
                location.pathname === item.path
                  ? "contained"
                  : "outlined"
              }
              sx={{
                borderRadius: 3,
                px: 2.5,
                py: 1,
                fontWeight: "bold",
                textTransform: "none",

                bgcolor:
                  location.pathname === item.path
                    ? "white"
                    : "transparent",

                color:
                  location.pathname === item.path
                    ? "#1565c0"
                    : "white",

                borderColor: "white",

                "&:hover": {
                  bgcolor: "white",
                  color: "#1565c0"
                }
              }}
            >
              {item.text}
            </Button>

          ))}

        </Box>

        {/* LOGOUT */}
        <Button
          variant="contained"
          color="error"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            borderRadius: 3,
            px: 3,
            py: 1,
            fontWeight: "bold",
            textTransform: "none",
            boxShadow: 3
          }}
        >
          Logout
        </Button>

      </Paper>

      {/* PAGE CONTENT */}
      <Box
        sx={{
          p: 4
        }}
      >
        <Outlet />
      </Box>

    </Box>
  );
};

export default PatientLayout;