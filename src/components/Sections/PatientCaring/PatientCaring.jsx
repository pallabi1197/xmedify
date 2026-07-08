import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import VerifiedIcon from "@mui/icons-material/Verified";

import styles from "./PatientCaring.module.css";

import doctorImage from "../../../assets/PC_1.png";
import patientImage from "../../../assets/PC_2.png";

const features = [
  "Stay Updated About Your Health",
  "Check Your Results Online",
  "Manage Your Appointments",
];

const PatientCaring = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Grid container spacing={8} className={styles.main}>
          {/* Left Side Images */}
          <Grid item xs={12} md={6}>
            <Box className={styles.imageWrapper}>
              {/* Top Image */}
              <Box className={styles.topImageContainer}>
                <img
                  src={doctorImage}
                  alt="Doctor Consultation"
                  className={styles.image}
                />
              </Box>

              {/* Floating Card */}
              <Box className={styles.floatingCard}>
                <Box className={styles.iconWrapper}>
                  <LocalPhoneIcon fontSize="small" />
                </Box>

                <Box>
                  <Typography className={styles.cardTitle}>
                    Free Consultation
                  </Typography>
                  <Typography className={styles.cardSubTitle}>
                    Consultation with the best
                  </Typography>
                </Box>
              </Box>

              {/* Bottom Image */}
              <Box className={styles.bottomImageContainer}>
                <img
                  src={patientImage}
                  alt="Patient Caring"
                  className={styles.image}
                />
              </Box>
            </Box>
          </Grid>

          {/* Right Side Content */}
          <Grid item xs={12} md={6}>
            <Typography className={styles.subTitle}>
              HELPING PATIENTS FROM AROUND THE GLOBE!!
            </Typography>

            <Typography className={styles.title}>
              Patient <span className={styles.highlight}>Caring</span>
            </Typography>

            <Typography className={styles.description}>
              Our goal is to deliver quality of care in a courteous,
              respectful, and compassionate manner. We hope you will
              allow us to care for you and strive to be the first and
              best choice for healthcare.
            </Typography>

            <Box className={styles.featureList}>
              {features.map((item, index) => (
                <Box className={styles.featureItem} key={index}>
                  <VerifiedIcon className={styles.featureIcon} />
                  <Typography className={styles.featureText}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default PatientCaring;