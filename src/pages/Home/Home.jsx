import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import HeroSlider from "../../components/Sections/HeroSlider/HeroSlider";
import HeroServices from "../../components/Sections/HeroServices/HeroServices";
import Specialization from "../../components/Sections/Specialization/Specialization";
import Specialists from "../../components/Sections/Specialists/Specialists";
import PatientCaring from "../../components/Sections/PatientCaring/PatientCaring";
import Blogs from "../../components/Sections/Blogs/Blogs";
import OurFamilies from "../../components/Sections/OurFamilies/OurFamilies";
import FAQs from "../../components/Sections/FAQs/FAQs";

import { Box, Container, Stack } from "@mui/material";
import SearchHospital from "../../components/Sections/SearchHospital/SearchHospital";
import Offers from "../../components/Sections/Offers/Offers";

const Home = () => {
  return (
    <>
      <Box>
        <Box
          sx={{
            background:
              "linear-gradient(#E7F0FF , rgba(232, 241, 255, 0.47) 90%, #fff 10%)",
          }}
          mb={4}
        >
          <Navbar />

          <Container maxWidth="xl">
            <HeroSlider />

            <Stack
              p={{ xs: 2.5, md: 8 }}
              mt={{ xs: -2, md: 0, lg: -6, xl: -10 }}
              position="relative"
              zIndes={99}
              bgcolor="#fff"
              borderRadius="15px"
              spacing={10}
              boxShadow="0 0 12px rgba(0,0,0,0.1)"
            >
              <SearchHospital />
              <HeroServices/>
            </Stack>
          </Container>
        </Box>
        <Offers />
        <Specialization />
        <Specialists />
        <PatientCaring />
        <Blogs />
        <OurFamilies />
        <FAQs />
      </Box>
    </>
  );
};

export default Home;
