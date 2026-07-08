import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Search from "./pages/Search/Search.jsx";
import Bookings from "./pages/Bookings/Bookings.jsx";
import Home from "./pages/Home/Home.jsx";
import { createTheme, ThemeProvider } from "@mui/material";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "my-bookings",
        element: <Bookings />,
      },
      {
        path: "/",
        element: <Home />,
      },
    ],
  },
]);

export const theme = createTheme({
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
  palette: {
    primary: {
      main: "#2aa7ff",
      green: "#00a500",
      secondary: "#1B3c74",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          textTransform: "none",
        },
        contained: {
          color: "#fff",
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          width: "100%",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        h1: {
          color: "#000000",
          fontSize: "56px",
          fontWeight: "700",
        },
        h2: {
          color: "#1b3c74",
          fontSize: "48px",
          fontWeight: "600",
          lineHeight: "1.2",
        },
        h3: {
          color: "#102851",
          fontSize: "30px",
          fontWeight: "500",
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          background: "#fafbfe",
          borderRadius: "8px",
          color: "#abb6c7",
          "& .MuiOutlinedInput-notchedOutline, &:hover .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "#f0f0f0",
            },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          background: "#fafbfe",
          borderRadius: "8px",
          color: "#abb6c7",
          "& .MuiOutlinedInput-notchedOutline, &:hover .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "#f0f0f0",
            },
        },
      },
    },
    breakpoints:{
      values:{
        xs:0,
        sm:600,
        md:900,
        lg:1200,
        xl:1536,
      }
    }
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />  
    </ThemeProvider>
  </StrictMode>
);
