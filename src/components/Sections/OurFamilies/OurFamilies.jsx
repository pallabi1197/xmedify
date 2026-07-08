import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import PersonIcon from "@mui/icons-material/Person";

import styles from "./OurFamilies.module.css";

const cardData = [
  {
    icon: <FavoriteIcon fontSize="large" />,
    value: "5000+",
    label: "Happy Patients",
    iconBg: "#E8F4FD",
    iconColor: "#3AA3FF",
  },
  {
    icon: <LocalHospitalIcon fontSize="large" />,
    value: "200+",
    label: "Hospitals",
    iconBg: "#FCEFEA",
    iconColor: "#FF6B4A",
  },
  {
    icon: <MedicalServicesIcon fontSize="large" />,
    value: "1000+",
    label: "Laboratories",
    iconBg: "#FDF5E6",
    iconColor: "#F8B400",
  },
  {
    icon: <PersonIcon fontSize="large" />,
    value: "700+",
    label: "Expert Doctors",
    iconBg: "#E8F8EF",
    iconColor: "#49C97A",
  },
];

const OurFamilies = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Grid container spacing={8} className={styles.main}>
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <Box className={styles.leftCard}>
              <Typography className={styles.subTitle}>
                CARING FOR THE HEALTH OF YOU AND YOUR FAMILY.
              </Typography>

              <Typography className={styles.title}>Our Families</Typography>

              <Typography className={styles.description}>
                We will work with you to develop individualised care plans,
                including management of chronic diseases. If we cannot assist,
                we can provide referrals or advice about the type of
                practitioner you require. We treat all enquiries sensitively and
                in the strictest confidence.
              </Typography>
            </Box>
          </Grid>

          {/* Right Cards */}
          <Grid item xs={12} md={6} className={styles.rightCard}>
            <Grid container spacing={3} className={styles.rightCardgrid}>
              {cardData.map((card, index) => (
                <Grid
                  item
                  xs={6}
                  key={index}
                  className={index % 2 !== 0 ? styles.offsetCard : ""}
                >
                  <Box className={styles.card}>
                    <Box
                      className={styles.iconWrapper}
                      sx={{
                        backgroundColor: card.iconBg,
                        color: card.iconColor,
                      }}
                    >
                      {card.icon}
                    </Box>

                    <Typography className={styles.cardNumber}>
                      {card.value}
                    </Typography>

                    <Typography className={styles.cardLabel}>
                      {card.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default OurFamilies;
