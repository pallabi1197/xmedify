import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { Box, Container, Stack, Typography } from "@mui/material";
import SearchBar from "../../components/SearchBar/SearchBar";
import HospitalCard from "../../components/HospitalCard/HospitalCard";
import cta from "../../assets/sidebar.png";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFileredBookings] = useState([]);

  useEffect(() => {
    const localBookings = localStorage.getItem("bookings") || "[]";
    setBookings(JSON.parse(localBookings));
  }, []);

  useEffect(() => {
    setFileredBookings(bookings);
  }, [bookings]);

  return (
    <div>
      <Navbar />
      <Box
        sx={{
          background: "linear-gradient(#EFF5FE, rgba(241,247,255,0.47))",
        }}
      >
        <Box
          sx={{
            mb: "50px",
            pt: { xs: 3, md: 1 },
            position: "relative",
            background: "linear-gradient(90deg, #2AA7FF, #0C8CE5)",
            borderBottomLeftRadius: "1rem",
            borderBottomRightRadius: "1rem",
          }}
        >
          <Container
            maxWidth="lg"
            sx={{
              px: { xs: 0, md: 5 },
            }}
          >
            <Stack
              sx={{
                flexDirection: {
                  xs: "column",
                  md: "row",
                },
                gap: {
                  xs: 0,
                  md: 12,
                },
                alignItems: {
                  xs: "center",
                  md: "flex-end",
                },
              }}
            >
              <Typography
                component="h1"
                sx={{
                  pb: 1,
                  fontSize: {
                    xs: 32,
                    md: 40,
                  },
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                My Bookings
              </Typography>
              <Box
                sx={{
                  bgcolor: "#fff",
                  p: 3,
                  flexGrow: 1,
                  borderRadius: 2,
                  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                  transform: "translateY(50px)",
                  width: {
                    xs: 1,
                    md: "auto",
                  },
                }}
              >
                <SearchBar
                  list={bookings}
                  filterList={setFileredBookings}
                />
              </Box>
            </Stack>
          </Container>
        </Box>
        <Container maxWidth="xl" sx={{ pt: 8, pb: 10, px: { xs: 0, md: 4 } }}>
          <Stack
            sx={{
              alignItems: "flex-start",
              flexDirection: {
                md: "row",
              },
            }}
          >
            <Stack
              sx={{
                mb: {
                  xs: 4,
                  md: 0,
                },
                gap: 3,
                width: {
                  xs: 1,
                  md: "calc(100% - 384px)",
                },
                mr: "24px",
              }}
            >
              {filteredBookings.length > 0 &&
                filteredBookings.map((hospital) => (
                  <HospitalCard
                    key={hospital["Hospital Name"]}
                    details={hospital}
                    booking={true}
                  />
                ))}

              {filteredBookings.length == 0  && (
                <Typography variant="h3" bgcolor="#fff" p={3} borderRadius={2}>
                  No Bookings Found!
                </Typography>
              )}
            </Stack>
            <img src={cta} width={360} height="auto" alt="banner" />
          </Stack>
        </Container>
      </Box>
    </div>
  );
};

export default Bookings;
