import {
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import  { useState } from "react";
import { Link } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import styles from "./Navbar.module.css";
import logo from "../../assets/Group 7.png";

const Navbar = () => {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <Box sx={{ p: 1, bgcolor: "primary.main" }}>
        <Typography
          sx={{
            fontSize: "12px",
            textAlign: "center",
            color: "#fff",
            fontWeight: "200",
          }}
        >
          The health and well-being of our patients and their health care team
          will always be our priority, so we follow the best practices for
          cleanliness.
        </Typography>
      </Box>
      <Container
        maxWidth="xl"
      >
        <Stack
          sx={{
            flexDirection: "row",
            gap: 2,
            alignItems: "center",
            justifyContent: "space-between",
            py: 2,
          }}
        >
          <Link to="/">
            <img src={logo} alt="logo" height={27} />
          </Link>

          {(!isMobile || menuOpen) && (
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={4}
              alignItems={{ xs: "flex-start", md: "center" }}
              className={styles.navlink}
              pt={{ xs: "12", md: "1" }}
              pb={{ xs: "4", md: "1" }}
              px={{ xs: "4", md: "0" }}
              sx={
                isMobile
                  ? {
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bgcolor: "#E7F0FF",
                      zIndex: 10,
                      p: 3,
                      pt: 6,
                      boxShadow: 3,
                    }
                  : {}
              }
            >
              {isMobile && (
                <IconButton
                  onClick={() => setMenuOpen(false)}
                  sx={{ position: "absolute", top: 8, right: 16 }}
                >
                  <CloseIcon />
                </IconButton>
              )}

              <Link>Find Doctors</Link>
              <Link to="/search">Hospitals</Link>
              <Link>Medicines</Link>
              <Link>Surgeries</Link>
              <Link>Software for Provider</Link>
              <Link>Facilities</Link>
              <Link to="/my-bookings">
                <Button variant="contained" disableElevation>
                  My Bookings
                </Button>
              </Link>
            </Stack>
          )}

          {isMobile && (
            <IconButton onClick={() => setMenuOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Stack>
      </Container>
    </header>
  );
};
export default Navbar;
