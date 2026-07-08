import { CssBaseline } from "@mui/material";
import DownloadApp from "./components/Sections/DownloadApp/DownloadApp";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router-dom";
import "./App.css";
export default function App() {
  return (
    <div className="app">
      <CssBaseline />
      <Outlet />
      <DownloadApp />
      <Footer />
    </div>
  );
}
