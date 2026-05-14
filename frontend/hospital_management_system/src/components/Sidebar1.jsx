import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EventIcon from "@mui/icons-material/Event";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const menuByRole = {
  ADMIN: [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/admin" },
    { text: "Doctors", icon: <LocalHospitalIcon />, path: "/admin/doctors" },
    { text: "Patients", icon: <PeopleIcon />, path: "/admin/patients" }
  ],
  DOCTOR: [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/doctor" },
    { text: "Appointments", icon: <EventIcon />, path: "/doctor/appointments" }
  ],
  PATIENT: [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/patient" },
    { text: "Book Appointment", icon: <EventIcon />, path: "/patient/book" }
  ]
};

const Sidebar = () => {
  const navigate = useNavigate();

  // 🔐 Get role safely
  const role = localStorage.getItem("role");

  // ✅ ALWAYS fallback to empty array
  const menuItems = menuByRole[role] || [];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box"
        }
      }}
    >
      <Toolbar />
      <List>
        {menuItems.map((item, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton onClick={() => navigate(item.path)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
