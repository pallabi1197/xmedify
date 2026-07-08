import { Box, Button, Chip, Divider, Stack, Typography } from "@mui/material";
import { useState } from "react";
import icon from "../../assets/icon-hospital.png";
import thumb from "../../assets/thumb.png";
import Calender from "../Calender/Calender";
import { format } from "date-fns";

const HospitalCard = ({
  details,
  availableSlots,
  handleBooking,
  booking = false,
}) => {
  const [showCalender, setShowCalender] = useState(false);

  return (
    <Box
      sx={{
        borderRadius: 2,
        backgroundColor: "#fff",
        padding: "60px",
        mb: "20px",
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 1, md: 4 }}
        sx={{
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        <Box
          component="img"
          src={icon}
          width={{ xs: 64, md: 130 }}
          height="auto"
          sx={{ flexShrink: 0, alignSelf: "start" }}
        />
        <Box flex={1}>
          <Typography
            component="h3"
            sx={{
              color: "#14BEF0",
              fontWeight: 600,
              fontSize: "20px",
              mb: 1,
              textTransform: "capitalize",
              lineHeight: 1,
            }}
          >
            {details["Hospital Name"].toLowerCase()}
          </Typography>

          <Typography
            sx={{
              textTransform: "capitalize",
              color: "#414146",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            {`${details["City"].toLowerCase()}, ${details["State"]}`}
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              mb: 1,
            }}
          >
            {details["Hospital Type"]}
          </Typography>
          <Stack direction="row" flexWrap="wrap" spacing="4px" mb={2}>
            <Typography
              sx={{
                color: "#02A401",
                fontWeight: 800,
                textTransform: "capitalize",
              }}
            >
              Free
            </Typography>
            <Typography
              sx={{ textDecoration: "line-through", color: "#787887" }}
            >
              500
            </Typography>
            <Typography>Consultation fee at clinic</Typography>
          </Stack>
          <Divider sx={{ borderStyle: "dashed", mb: 2 }} />
          <Stack
            direction="row"
            alignItems="center"
            sx={{
              bgcolor: "#00A500",
              py: "4px",
              borderRadius: 1,
              width: "44px",
              height: "22px",
              gap: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src={thumb}
              width={{ xs: 16, md: 20 }}
              height={{ xs: 16, md: 20 }}
            />
            <Typography
              sx={{
                color: "#fff",
                fontSize: "14px",
                fontWeight: 700,
                opacity: "0.5",
              }}
            >
              {details["Hospital overall rating"] == "Not Available"
                ? 0
                : details["Hospital overall rating"]}
            </Typography>
          </Stack>
        </Box>
        <Stack
          sx={{
            justifyContent: booking ? "flex-start" : "flex-end",
          }}
        >
          {!booking && (
            <>
              <Typography
                sx={{
                  textAlign: "center",
                  color: "#01A400",
                  fontSize: "14px",
                  fontWeight: "500",
                  mb: 1,
                }}
              >
                Available Today
              </Typography>
              <Button
                variant="contained"
                disableElevation
                onClick={() => setShowCalender((prev) => !prev)}
              >
                {!showCalender
                  ? "Book FREE Center Visit"
                  : "Hide Booking Calender"}
              </Button>
            </>
          )}
          {booking && (
            <Stack direction="row" spacing={1} mt={{ xs: 2, md: 0 }}>
              <Chip
                label={details.bookingTime}
                variant="outlined"
                color="primary"
                sx={{
                  borderRadius: 1,
                  fontSize: "14px",
                }}
              />
              <Chip
                label={format(new Date(details.bookingDate), "dd MMMM yyyy")}
                variant="outlined"
                color="success"
                sx={{
                  borderRadius: 1,
                  fontSize: "14px",
                }}
              />
            </Stack>
          )}
        </Stack>
      </Stack>
      {showCalender && (
        <Calender
          details={details}
          availableSlots={availableSlots}
          handleBooking={handleBooking}
        />
      )}
    </Box>
  );
};

export default HospitalCard;
