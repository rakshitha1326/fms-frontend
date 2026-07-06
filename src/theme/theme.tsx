import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1565C0",
    },
    secondary: {
      main: "#0D47A1",
    },
  },

  typography: {
    fontFamily: "Segoe UI, Arial, sans-serif",
  },
});

export default theme;