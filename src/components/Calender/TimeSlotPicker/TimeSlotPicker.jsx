import React from "react";
import Container from "@mui/material/Container";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

const TimeSlotPicker = ({
  availableSlots,
  selectedDate,
  details,
  handleBooking,
}) => {
  const CustomChip = (props) => (
    <Chip
      label={props.label}
      color="primary"
      variant="outlined"
      sx={{
        borderRadius: "5px",
        fontSize: { xs: 10, md: 14 },
        cursor: "pointer",
        mr: { xs: 1, md: 3 },
      }}
      onClick={props.handleClick}
    />
  );
  const handleClick = (slot) => {
    handleBooking({ ...details, bookingDate: selectedDate, bookingTime: slot });
  };

  return (
    <Stack
      divider={<Divider orientation="horizontal" flexItem />}
      sx={{
        pt: 3,
        gap: {
          xs: 2,
          md: 3,
        },
      }}
    >
      {availableSlots.morning.length > 0 && (
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            px: {
              xs: 0,
              md: 6,
            },
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Typography
            sx={{
              width: {
                xs: 1,
                md: "15%",
              },
              fontSize: {
                xs: 14,
                md: 16,
              },
            }}
          >
            Morning
          </Typography>

          {availableSlots.morning.map((slot) => (
            <CustomChip
              key={slot}
              label={slot}
              handleClick={() => handleClick(slot)}
            />
          ))}
        </Stack>
      )}

      {availableSlots.afternoon.length > 0 && (
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            px: {
              xs: 0,
              md: 6,
            },
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              width: {
                xs: 1,
                md: "15%",
              },
              fontSize: {
                xs: 14,
                md: 16,
              },
            }}
          >
            Afternoon
          </Typography>

          {availableSlots.afternoon.map((slot) => (
            <CustomChip
              key={slot}
              label={slot}
              handleClick={() => handleClick(slot)}
            />
          ))}
        </Stack>
      )}

      {availableSlots.evening.length > 0 && (
        <Stack
          sx={{
            flexDirection: "row",
            alignItems: "center",
            px: {
              xs: 0,
              md: 6,
            },
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              width: {
                xs: 1,
                md: "15%",
              },
              fontSize: {
                xs: 14,
                md: 16,
              },
            }}
          >
            Evening
          </Typography>

          {availableSlots.evening.map((slot) => (
            <CustomChip
              key={slot}
              label={slot}
              handleClick={() => handleClick(slot)}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
};

export default TimeSlotPicker;
