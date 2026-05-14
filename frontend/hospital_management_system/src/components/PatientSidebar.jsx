// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemButton,
//   Toolbar,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import PatientProfile from "../pages/patient/PatientProfile";
// import PatientDashboard from "../pages/patient/PatientDashboard";

// const drawerWidth = 220;

// const PatientSidebar = () => {
//   const navigate = useNavigate();

//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         width: drawerWidth,
//         "& .MuiDrawer-paper": {
//           width: drawerWidth,
//           boxSizing: "border-box",
//         },
//       }}
//     >
//       <Toolbar />
//       <List>
//         <ListItem disablePadding>
//           <ListItemButton onClick={() =>  navigate("/patient")}>
//             <ListItemText primary="Dashboard" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/patient/profile")}>
//             <ListItemText primary="My Profile" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton onClick={() => navigate("/patient/book")}>
//             <ListItemText primary="Book Appointment" />
//           </ListItemButton>
//         </ListItem>
//       </List>
//     </Drawer>
//   );
// };

// export default PatientSidebar;
