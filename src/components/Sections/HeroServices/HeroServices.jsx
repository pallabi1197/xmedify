import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined";
import LocalTaxiOutlinedIcon from "@mui/icons-material/LocalTaxiOutlined";

import styles from "./HeroServices.module.css";

const categories = [
  {
    id: 1,
    title: "Doctors",
    icon: <PersonOutlineOutlinedIcon fontSize="large" />,
  },
  {
    id: 2,
    title: "Labs",
    icon: <MedicalServicesOutlinedIcon fontSize="large" />,
  },
  {
    id: 3,
    title: "Hospitals",
    icon: <LocalHospitalOutlinedIcon fontSize="large" />,
  },
  {
    id: 4,
    title: "Medical Store",
    icon: <MedicationOutlinedIcon fontSize="large" />,
  },
  {
    id: 5,
    title: "Ambulance",
    icon: <LocalTaxiOutlinedIcon fontSize="large" />,
  },
];

const HeroServices = () => {
  const [selected, setSelected] = useState(3);

  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        {/* Search Form */}
        {/* <Grid container spacing={3} className={styles.searchWrapper}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="State"
              className={styles.searchField}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="City"
              className={styles.searchField}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <Button
              variant="contained"
              startIcon={<SearchIcon />}
              className={styles.searchButton}
              fullWidth
            >
              Search
            </Button>
          </Grid>
        </Grid> */}

        {/* Heading */}
        <Typography className={styles.heading}>
          You may be looking for
        </Typography>

        {/* Category Cards */}
        <Box className={styles.categoryGrid}>
          {categories.map((item) => (
            <Box
              key={item.id}
              className={`${styles.card} ${
                selected === item.id ? styles.activeCard : ""
              }`}
              onClick={() => setSelected(item.id)}
            >
              <Box className={styles.iconWrapper}>{item.icon}</Box>

              <Typography className={styles.cardTitle}>{item.title}</Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default HeroServices;
