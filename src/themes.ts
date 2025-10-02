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
      paper: blueGrey[900],
      default: grey[900],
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
      default: "#fff",
      paper: "#ffd2b4",
    },
    primary: {
      main: "#ffe7d8",
      light: "#fff0e6",
      dark: "#f0bc9c",
      contrastText: "#000",
    },
    secondary: {
      main: "#eeb18b",
      light: "#fccdb0",
      dark: "#c4855e",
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

import { createTheme } from "@mui/material/styles";
