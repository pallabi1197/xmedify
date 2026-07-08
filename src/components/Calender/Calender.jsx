import { useState } from "react";
import { startOfDay } from "date-fns";
import { Box } from "@mui/material";
import TimeSlotPicker from "./TimeSlotPicker/TimeSlotPicker";
import DaySelector from "./DaySelector/DaySelector";

const Calender = ({ details, availableSlots, handleBooking }) => {
  const [selectedDate, setSelectedDate] = useState(startOfDay(new Date()));

  const totalSlots =
    availableSlots.morning.length +
    availableSlots.afternoon.length +
    availableSlots.evening.length;

  return (
    <Box>
      <DaySelector
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        totalSlots={totalSlots}
      />
      <TimeSlotPicker
        availableSlots={availableSlots}
        selectedDate={selectedDate}
        details={details}
        handleBooking={handleBooking}
      />
    </Box>
  );
};

export default Calender;
