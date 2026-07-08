import React from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import styles from "./Blogs.module.css";

import newsImage from "../../../assets/Blogs.png"
import doctorImage from "../../../assets/doctor.jpg.png"



const newsData = [
  {
    id: 1,
    category: "Medical",
    date: "March 31, 2022",
    title: "6 Tips To Protect Your Mental Health When You’re Sick",
    author: "Rebecca Lee",
  },
  {
    id: 2,
    category: "Medical",
    date: "March 31, 2022",
    title: "6 Tips To Protect Your Mental Health When You’re Sick",
    author: "Rebecca Lee",
  },
  {
    id: 3,
    category: "Medical",
    date: "March 31, 2022",
    title: "6 Tips To Protect Your Mental Health When You’re Sick",
    author: "Rebecca Lee",
  },
];

const Blogs = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Typography className={styles.subTitle}>
          Blog & News
        </Typography>

        <Typography className={styles.title}>
          Read Our Latest News
        </Typography>

        <Grid container spacing={3} className={styles.main}>
          {newsData.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card className={styles.card} elevation={0}>
                <CardMedia
                  component="img"
                  image={newsImage}
                  alt={item.title}
                  className={styles.cardImage}
                />

                <CardContent className={styles.cardContent}>
                  <Box className={styles.metaInfo}>
                    <Typography className={styles.metaText}>
                      {item.category}
                    </Typography>

                    <span className={styles.separator}>|</span>

                    <Typography className={styles.metaText}>
                      {item.date}
                    </Typography>
                  </Box>

                  <Typography className={styles.cardTitle}>
                    {item.title}
                  </Typography>

                  <Box className={styles.authorWrapper}>
                    <Avatar
                      src={doctorImage}
                      alt={item.author}
                      className={styles.avatar}
                    />
                    <Typography className={styles.authorName}>
                      {item.author}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Blogs;