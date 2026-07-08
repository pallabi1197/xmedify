import React from "react";
import { Box, Container } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./Offers.module.css";

// Dummy Images
import banner1 from "../../../assets/swiper1.png";
import banner2 from "../../../assets/swiper2.png";


const banners = [
  { id: 1, image: banner1 },
  { id: 2, image: banner2 },
  { id: 3, image: banner1 },
  { id: 4, image: banner2 },
  { id: 5, image: banner1 },
];

const Offers = () => {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={3}
          centeredSlides={true}
          loop={true}
          spaceBetween={20}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              centeredSlides: false,
            },
            600: {
              slidesPerView: 2,
              centeredSlides: true,
            },
            900: {
              slidesPerView: 3,
              centeredSlides: true,
            },
          }}
          className={styles.swiper}
        >
          {banners.map((item) => (
            <SwiperSlide key={item.id}>
              <Box className={styles.bannerCard}>
                <img
                  src={item.image}
                  alt={`Banner ${item.id}`}
                  className={styles.bannerImage}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default Offers;