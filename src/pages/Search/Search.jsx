import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar";
import SearchHospital from "../../components/Sections/SearchHospital/SearchHospital";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { Box, Container, Stack, Typography } from "@mui/material";
import icon from "../../assets/icon.png";
import HospitalCard from "../../components/HospitalCard/HospitalCard";
import BookingModal from "../../components/BookingModal/BookingModal";
import AutohideSnackbar from "../../components/AutohideSnackbar/AutohideSnackbar";
import cta from "../../assets/sidebar.png";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hospitals, setHospitals] = useState([]);
  const [state, setState] = useState(searchParams.get("state"));
  const [city, setCity] = useState(searchParams.get("city"));
  const availableSlots = {
    morning: ["11:30 AM"],
    afternoon: ["12:00 PM", "12:30 PM", "1:30 PM", "2:00 PM", "2:30 PM"],
    evening: ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM"],
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({});
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getHospitals = async () => {
      setHospitals([]);
      setIsLoading(true);
      try {
        const response = await axios.get(
          `https://meddata-backend.onrender.com/data?state=${state}&city=${city}`,
        );
        setHospitals(response.data);
      } catch (error) {
        console.log(error);
      }
      setIsLoading(false);
    };
    if (state && city) {
      getHospitals();
    }
  }, [state, city]);

  useEffect(() => {
    setState(searchParams.get("state"));
    setCity(searchParams.get("city"));
  }, [searchParams]);

  const showBookingModal = (details) => {
    setBookingDetails(details);
    setIsModalOpen(true);
  };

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
              background: "#FFFFFF",
              p: 3,
              borderRadius: 2,
              transform: "translatey(50px)",
              mb: "50px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            }}
          >
            <SearchHospital />
          </Container>
        </Box>
        <Container maxWidth="xl" sx={{ pt: 8, pb: 10, px: { xs: 0, md: 4 } }}>
          {hospitals.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "20px", md: "24px" },
                  fontWeight: "500",
                  lineHeight: "1.1",
                  mb: 2,
                  ml: { xs: 2, md: 0 },
                }}
              >
                {`${hospitals.length} medical centers available in `}
                <span style={{ textTransform: "capitalize" }}>
                  {city.toLowerCase()}
                </span>
              </Typography>
              <Stack direction="row" spacing={2} sx={{ ml: { xs: 2, md: 0 } }}>
                <img src={icon} height="22" width="22" alt="icon" />
                <Typography sx={{ color: "#787887", lineHeight: "1.4" }}>
                  Book appointments with minimum wait-time & verified doctor
                  details
                </Typography>
              </Stack>
            </Box>
          )}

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
              {hospitals.length > 0 &&
                hospitals.map((hospital) => (
                  <HospitalCard
                    key={hospital["Hospital Name"]}
                    details={hospital}
                    availableSlots={availableSlots}
                    handleBooking={showBookingModal}
                  />
                ))}
              {isLoading && <Typography variant="h3">Loading...</Typography>}
              {!state && (
                <Typography variant="h3" sx={{p:2}}>
                  Please select state and city
                </Typography>
              )}
            </Stack>
            <img src={cta} width={360} height="auto" alt="banner" />
          </Stack>
        </Container>
        <BookingModal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          bookingDetails={bookingDetails}
          showSuccessMessage={setShowBookingSuccess}
        />
        {showBookingSuccess && (
          <AutohideSnackbar
            open={showBookingSuccess}
            setOpen={setShowBookingSuccess}
            message="Booking Successful"
          />
        )}
      </Box>
    </div>
  );
};

export default Search;
