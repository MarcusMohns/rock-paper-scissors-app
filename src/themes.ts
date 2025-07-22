import { createTheme } from "@mui/material/styles";

export const darkTheme = createTheme({
  typography: {
    fontFamily: "Nunito, monospace, Segoe UI,Raleway",
    fontSize: 14,
    fontWeightRegular: 600,
    fontWeightBold: 800,
  },
  palette: {
    mode: "dark",
    background: {
      default: "#111222",
      paper: "#181c35",
    },
    primary: {
      main: "#3D5499",
      light: "#B7C1E1",
      dark: "#314075",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#2e395c",
      light: "#4e609e",
      dark: "#2a3250",
      contrastText: "#ffffff",
    },
    success: {
      main: "#34920e",
      light: "#599c3e",
      dark: "#2a6313",
      contrastText: "#2a6313",
    },
    error: {
      main: "#aa2a2a",
      light: "#bb3737",
      dark: "#8d1818",
      contrastText: "#8d1818",
    },
    info: {
      main: "#b8b8b8",
      light: "#dddddd",
      dark: "#8f8f8f",
      contrastText: "#554c4c",
    },
  },
});

export const lightTheme = createTheme({
  typography: {
    fontFamily: "Nunito, monospace, Segoe UI,Raleway",
    fontSize: 14,
    fontWeightRegular: 600,
    fontWeightBold: 800,
  },
  palette: {
    mode: "light",
    background: {
      default: "#fffbf5",
      paper: "#e9d7b9",
    },
    primary: {
      main: "#f3e9d9",
      light: "#f0e8dc",
      dark: "#e2d2b8",
      contrastText: "#000000",
    },
    secondary: {
      main: "#b9cbe9",
      light: "#c9d5e9",
      dark: "#a6bde4",
      contrastText: "#000000",
    },
    success: {
      main: "#2dbb11",
      light: "#94ec82",
      dark: "#37ad1f",
      contrastText: "#7dda66",
    },
    error: {
      main: "#9D3434",
      light: "#c90303",
      dark: "#db4242",
      contrastText: "#f08787",
    },
    info: {
      main: "#3f3939",
      light: "#696060",
      dark: "#2c2727",
    },
    warning: {
      main: "#e6c56a",
      light: "#af964a",
      dark: "#e2b63e",
    },
  },
});
