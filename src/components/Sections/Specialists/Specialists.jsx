import React from "react";
import { Box, Container, Typography } from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./Specialists.module.css";

// Dummy Images
import doctor1 from "../../../assets/Dr. Lesley Hull.png";
import doctor2 from "../../../assets/Dr. Ahmad Khan.png";
import doctor3 from "../../../assets/Dr. Heena Sachdeva.png";
import doctor4 from "../../../assets/Dr. Ankur Sharma.png";
import doctor5 from "../../../assets/Dr. Ahmad Stevens.png";


const doctors = [
  {
    id: 1,
    image: doctor1,
    name: "Dr. Lesley Hull",
    speciality: "Medicine",
  },
    {
    id: 2,
    image: doctor2,
    name: "Dr. Ahmad Khan",
    speciality: "Neurologist",
  },
  {
    id: 3,
    image: doctor3,
    name: "Dr. Heena Sachdeva",
    speciality: "Orthopadics",
  },
  {
    id: 4,
    image: doctor4,
    name: "Dr. Ankur Sharma",
    speciality: "Medicine",
  },
  {
    id: 5,
    image: doctor5,
    name: "Dr. Ahmad Stevens",
    speciality: "Neurologist",
  },
];

const Specialists = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Typography className={styles.title}>
          Our Medical Specialist
        </Typography>

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={4}
          centeredSlides={false}
          loop={true}
          spaceBetween={24}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.2,
              centeredSlides: true,
            },
            600: {
              slidesPerView: 2,
              centeredSlides: true,
            },
            900: {
              slidesPerView: 3,
              centeredSlides: true,
            },
            1200: {
              slidesPerView: 4,
              centeredSlides: true,
            },
          }}
           className={styles.customSwiper}
        >
          {doctors.map((doctor) => (
            <SwiperSlide key={doctor.id}>
              <Box className={styles.card}>
                <Box className={styles.imageWrapper}>
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className={styles.image}
                  />
                </Box>

                <Typography className={styles.name}>
                  {doctor.name}
                </Typography>

                <Typography className={styles.speciality}>
                  {doctor.speciality}
                </Typography>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default Specialists;