import React from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Container,
  Grid,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ScienceIcon from "@mui/icons-material/Science";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AmbulanceIcon from "@mui/icons-material/LocalShipping";
import styles from "./HeroSlider.module.css";
import heroimage from "../../../assets/hero_image.png";

const quickLinks = [
  { icon: <LocalHospitalIcon />, label: "Doctors" },
  { icon: <ScienceIcon />, label: "Labs" },
  { icon: <MedicalServicesIcon />, label: "Hospitals", active: true },
  { icon: <StorefrontIcon />, label: "Medical Store" },
  { icon: <AmbulanceIcon />, label: "Ambulance" },
];

const HeroSlider = () => {
  return (
    <Box className={styles.hero}>
      <Container maxWidth="lg">
        <Grid
          container
          spacing={4}
          sx={{
            justifyContent: "space-between",
            width: "106%",
            height: "500px",
            display: "flex",
          }}
        >
          <Grid item xs={12} md={6} sx={{ marginTop: "100px" }}>
            <Typography className={styles.tagline}>
              Skip the travel! Find Online
            </Typography>
            <Typography variant="h2" className={styles.heading}>
              Medical <span className={styles.highlight}>Centers</span>
            </Typography>
            <Typography variant="body1" className={styles.subtext}>
              Connect instantly with a 24/7 specialist or choose to <br />
              video visit a particular doctor.
            </Typography>
            <Button variant="contained" className={styles.ctaBtn} size="large">
              Find Centers
            </Button>
          </Grid>
          <Grid item xs={12} md={6} className={styles.heroImageWrapper}>
            <img src={heroimage} alt="logo" height={735} width={643} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSlider;
