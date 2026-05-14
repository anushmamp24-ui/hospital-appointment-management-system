import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  Avatar,
  Divider,
  Stack,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import LogoutIcon from "@mui/icons-material/Logout";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

const AdminLayout = () => {

  const navigate = useNavigate();

  const location = useLocation();

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");
  };

  // ACTIVE MENU STYLE
  const activeStyle = (path) => ({
    borderRadius: 3,
    mb: 1,
    bgcolor:
      location.pathname === path
        ? "rgba(255,255,255,0.15)"
        : "transparent",

    "&:hover": {
      bgcolor: "rgba(255,255,255,0.12)",
    },
  });

  return (

    <Box sx={{ display: "flex" }}>

      {/* SIDEBAR */}

      <Box
        sx={{
          width: 280,
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: 5,
        }}
      >

        <Box>

          {/* LOGO / HEADER */}

          <Box
            sx={{
              p: 3,
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >

            <Avatar
              sx={{
                bgcolor: "#3b82f6",
                width: 55,
                height: 55,
              }}
            >
              <AdminPanelSettingsIcon />
            </Avatar>

            <Box>

              <Typography
                variant="h5"
                fontWeight="bold"
              >
                HMS Admin
              </Typography>

              <Typography
                variant="body2"
                sx={{ opacity: 0.7 }}
              >
                Hospital Management
              </Typography>

            </Box>

          </Box>

          <Divider
            sx={{
              borderColor: "rgba(255,255,255,0.1)",
              mb: 2,
            }}
          />

          {/* MENU */}

          <List sx={{ px: 2 }}>

            {/* DASHBOARD */}

            <ListItemButton
              component={Link}
              to="/admin"
              sx={activeStyle("/admin")}
            >

              <ListItemIcon>
                <DashboardIcon sx={{ color: "white" }} />
              </ListItemIcon>

              <ListItemText
                primary="Dashboard"
              />

            </ListItemButton>

            {/* DOCTORS */}

            <ListItemButton
              component={Link}
              to="/admin/doctors"
              sx={activeStyle("/admin/doctors")}
            >

              <ListItemIcon>
                <LocalHospitalIcon
                  sx={{ color: "white" }}
                />
              </ListItemIcon>

              <ListItemText
                primary="Doctors"
              />

            </ListItemButton>

            {/* PATIENTS */}

            <ListItemButton
              component={Link}
              to="/admin/patients"
              sx={activeStyle("/admin/patients")}
            >

              <ListItemIcon>
                <PeopleIcon
                  sx={{ color: "white" }}
                />
              </ListItemIcon>

              <ListItemText
                primary="Patients"
              />

            </ListItemButton>

            {/* APPOINTMENTS */}

            <ListItemButton
              component={Link}
              to="/admin/appointments"
              sx={activeStyle("/admin/appointments")}
            >

              <ListItemIcon>
                <EventAvailableIcon
                  sx={{ color: "white" }}
                />
              </ListItemIcon>

              <ListItemText
                primary="Appointments"
              />

            </ListItemButton>

          </List>

        </Box>

        {/* FOOTER */}

        <Box p={2}>

          <Divider
            sx={{
              borderColor: "rgba(255,255,255,0.1)",
              mb: 2,
            }}
          />

         

          <Button
            fullWidth
            variant="contained"
            color="error"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{
              borderRadius: 3,
              py: 1.2,
              textTransform: "none",
              fontWeight: "bold",
              boxShadow: 3,
            }}
          >
            Logout
          </Button>

        </Box>

      </Box>

      {/* MAIN CONTENT */}

      <Box
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          bgcolor: "#f1f5f9",
        }}
      >

        {/* TOP HEADER */}

        <Box
          sx={{
            height: 80,
            bgcolor: "white",
            px: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: 1,
          }}
        >

          <Typography
            variant="h5"
            fontWeight="bold"
            color="#0f172a"
          >
            Admin Dashboard
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >

            <Avatar
              sx={{
                bgcolor: "#3b82f6",
              }}
            >
              A
            </Avatar>

            

          </Stack>

        </Box>

        {/* PAGE CONTENT */}

        <Box p={4}>
          <Outlet />
        </Box>

      </Box>

    </Box>
  );
};

export default AdminLayout;