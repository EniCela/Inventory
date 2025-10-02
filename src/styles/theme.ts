import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    onroad: Palette["primary"];
    completed: Palette["primary"];
    onhold: Palette["primary"];
    inprogress: Palette["primary"];
  }
  interface PaletteOptions {
    onroad?: PaletteOptions["primary"];
    completed?: PaletteOptions["primary"];
    onhold?: PaletteOptions["primary"];
    inprogress?: PaletteOptions["primary"];

  }
}

const theme = createTheme({
  typography: {
    fontFamily: "Open Sans, Arial, sans-serif",
    h1: {
      fontWeight: 600,
      fontSize: "30px",
      lineHeight: "100%",
    },
    body1: {
      fontWeight: 400,
      fontSize: "16px",
      lineHeight: "100%",
    },
  },
  palette: {
    onroad: {
      main: "#ECDE7C",
      contrastText: "#000000",
    },
    completed: {
      main: "#7AC14D",
      contrastText: "#fff",
    },
    onhold: {
      main: "#FE4C4A",
      contrastText: "#fff",
    },
    inprogress: {
      main: "#B3D99B",
      contrastText: "#fff",
    },
  },
});

export default theme;
