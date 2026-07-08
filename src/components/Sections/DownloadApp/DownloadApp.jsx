import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import vector from "../../../assets/Vector.png";
import apple from "../../../assets/apple_store.png.png";
import google from "../../../assets/google_play.png.png";
import mobileMockup from "../../../assets/mobileApp.png";
import styles from "./DownloadApp.module.css";

const DownloadApp = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Grid container spacing={8} className={styles.main}>
          {/* Left Side */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Box className={styles.imageWrapper}>
              <img
                src={mobileMockup}
                alt="Mobile App"
                className={styles.mobileImage}
              />
            </Box>
            <Box className={styles.arrowWrapper}>
              <img src={vector} alt="vector" />
            </Box>
          </Grid>

          {/* Right Side */}
          <Grid item xs={12} md={6}>
            <Box className={styles.content}>
              <Typography className={styles.heading}>
                Download the <br />
                <span className={styles.highlight}>Medify</span> App
              </Typography>
              <Typography className={styles.subText}>
                Get the link to download the app
              </Typography>
              <Box className={styles.formWrapper}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter phone number"
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">+91</InputAdornment>
                    ),
                  }}
                />

                <Button variant="contained" className={styles.smsButton}>
                  Send SMS
                </Button>
              </Box>
              <Box className={styles.storeButtons}>
                <img src={apple} alt="apple" />
                <img src={google} alt="google" />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default DownloadApp;
