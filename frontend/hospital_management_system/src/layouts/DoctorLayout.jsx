import React from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  CssBaseline,
  Button,
} from "@mui/material";

import {
  Outlet,
  useNavigate,
} from "react-router-dom";

const drawerWidth = 240;

export default function DoctorLayout() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex" }}>

      <CssBaseline />

      <AppBar
        position="fixed"
        sx={{ zIndex: 1201 }}
      >
        <Toolbar>

          <Typography
            variant="h6"
            sx={{ flexGrow: 1 }}
          >
            Doctor Dashboard
          </Typography>

          <Button
            color="inherit"
            onClick={logout}
          >
            Logout
          </Button>

        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >

        <Toolbar />

        <List>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() =>
                navigate("/doctor")
              }
            >
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() =>
                navigate("/doctor/appointmentstab")
              }
            >
              <ListItemText primary="Appointments" />
            </ListItemButton>
          </ListItem>

        </List>

      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: "#f4f6f8",
          minHeight: "100vh",
        }}
      >

        <Toolbar />

        <Outlet />

      </Box>

    </Box>
  );
}