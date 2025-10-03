import {
  indigo,
  green,
  lightGreen,
  amber,
  pink,
  purple,
  blue,
  red,
  teal,
  lime,
  blueGrey,
  deepPurple,
  deepOrange,
  grey,
  lightBlue,
  orange,
  brown,
} from "@mui/material/colors";
import { createTheme } from "@mui/material/styles";
export const darkTheme = createTheme({
  typography: {
    fontFamily: "Nunito, monospace, Segoe UI,Raleway",
    fontSize: 14,
    fontWeightRegular: 600,
    fontWeightBold: 800,
  },
  palette: {
    contrastThreshold: 4.5,
    mode: "dark",
    background: {
      paper: grey[900],
      default: blueGrey[900],
    },
    primary: {
      main: blueGrey[800],
      light: blueGrey[700],
      dark: blueGrey[900],
    },
    secondary: {
      main: grey[700],
      light: grey[500],
      dark: grey[900],
    },
    info: {
      main: grey[200],
      light: grey[100],
      dark: grey[400],
    },
    success: {
      main: green[700],
      light: green[500],
      dark: green[800],
      contrastText: "#fff",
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
    contrastThreshold: 4.5,
    mode: "light",

    background: {
      default: "#ffffff",
      paper: "#fff8e2ff",
      // paper: "#dda799",
    },
    primary: {
      main: "#ffebc4ff",
      light: "#ffffff",
      dark: "#cfd8d8",
      contrastText: "#000",
    },
    secondary: {
      main: "#DDE5FF",
      light: "#ffffff",
      dark: "#e0e0e0",
      contrastText: "#000",
    },
    info: {
      main: grey[800],
      light: grey[700],
      dark: grey[900],
    },
    success: {
      main: lightGreen[400],
      light: lightGreen[300],
      dark: lightGreen[600],
      contrastText: "#000",
    },
  },
});
