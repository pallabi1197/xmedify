import React, { useState } from "react";
import {
  Box,
  Button,
  Modal,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { format } from "date-fns";

const BookingModal = ({
  open,
  setOpen,
  bookingDetails,
  showSuccessMessage,
}) => {
  const [email, setEmail] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    const bookings = localStorage.getItem("bookings") || "[]";
    const oldBookings = JSON.parse(bookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify([
        ...oldBookings,
        {
          ...bookingDetails,
          bookingEmail: email,
        },
      ]),
    );

    showSuccessMessage(true);
    setEmail("");
    setOpen(false);
  };

  const formatDate = (day) => (day ? format(new Date(day), "E, d MMMM") : "");

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "95%", sm: 500, md: 600 },
    bgcolor: "background.paper",
    boxShadow: 24,
    borderRadius: 2,
    p: { xs: 3, md: 4 },
    outline: "none",
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <Box sx={style}>
        <Typography
          component="h3"
          variant="h5"
          sx={{
            mb: 2,
          }}
        >
          Confirm Booking
        </Typography>

        <Typography
          sx={{
            fontSize: 14,
            mb: 3,
          }}
        >
          Please enter your email to confirm booking for
          <Box
            component="span"
            sx={{
              fontWeight: 600,
              ml: 0.5,
            }}
          >
            {`${bookingDetails?.bookingTime || ""} on ${formatDate(
              bookingDetails?.bookingDate,
            )}`}
          </Box>
        </Typography>

        <form onSubmit={handleBooking}>
          <Stack spacing={2}>
            <TextField
              type="email"
              label="Enter your email"
              variant="outlined"
              fullWidth
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Stack direction="row" spacing={1}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disableElevation
              >
                Confirm
              </Button>

              <Button
                type="button"
                variant="outlined"
                size="large"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
            </Stack>
          </Stack>
        </form>
      </Box>
    </Modal>
  );
};

export default BookingModal;
