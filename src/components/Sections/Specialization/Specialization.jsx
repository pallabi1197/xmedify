import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import StethoscopeOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";

import styles from "./Specialization.module.css";

const specialisations = [
  {
    title: "Dentistry",
    icon: <MedicalServicesOutlinedIcon fontSize="large" />,
  },
  {
    title: "Primary Care",
    icon: <StethoscopeOutlinedIcon fontSize="large" />,
  },
  {
    title: "Cardiology",
    icon: <FavoriteBorderOutlinedIcon fontSize="large" />,
  },
  {
    title: "MRI Resonance",
    icon: <MonitorHeartOutlinedIcon fontSize="large" />,
  },
  {
    title: "Blood Test",
    icon: <ScienceOutlinedIcon fontSize="large" />,
  },
  {
    title: "Piscologist",
    icon: <ShieldOutlinedIcon fontSize="large" />,
  },
  {
    title: "Laboratory",
    icon: <LocalHospitalOutlinedIcon fontSize="large" />,
  },
  {
    title: "X-Ray",
    icon: <BiotechOutlinedIcon fontSize="large" />,
  },
];

const Specialization = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="lg">
        <Typography className={styles.title}>
          Find By Specialisation
        </Typography>

        <Grid container spacing={3} className={styles.main}>
          {specialisations.map((item, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <Paper elevation={0} className={styles.card}>
                <Box className={styles.iconWrapper}>
                  {item.icon}
                </Box>

                <Typography className={styles.cardTitle}>
                  {item.title}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box className={styles.buttonWrapper}>
          <Button
            variant="contained"
            className={styles.viewButton}
          >
            View All
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Specialization;