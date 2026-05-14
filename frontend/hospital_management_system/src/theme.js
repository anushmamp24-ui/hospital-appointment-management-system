import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // hospital blue
    },
    secondary: {
      main: "#2e7d32", // medical green
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});

export default theme;
