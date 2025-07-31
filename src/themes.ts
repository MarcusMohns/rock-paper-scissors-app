import {
  indigo,
  green,
  lightGreen,
  amber,
  pink,
  purple,
  blue,
  red,
  blueGrey,
  grey,
  lightBlue,
  orange,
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
      main: blueGrey[700],
      light: blueGrey[600],
      dark: blueGrey[800],
      contrastText: "#000",
    },
    secondary: {
      main: amber[500],
      light: amber[300],
      dark: amber[700],
      contrastText: "#000",
    },
    info: {
      main: grey[200],
      light: grey[100],
      dark: grey[400],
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
      default: amber[200],
      paper: amber[50],
    },
    primary: {
      main: amber[200],
      light: amber[200],
      dark: amber[500],
      contrastText: "#000",
    },
    secondary: {
      main: indigo[100],
      light: indigo[50],
      dark: indigo[200],
      contrastText: "#000",
    },
    info: {
      main: grey[800],
      light: grey[700],
      dark: grey[900],
    },
  },
});

import { createTheme } from "@mui/material/styles";
