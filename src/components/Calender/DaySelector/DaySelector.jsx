import { add, format, isEqual, startOfDay } from "date-fns";
import { Box, Divider, Stack, Typography } from "@mui/material";
import styles from "./DaySelector.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SlidePrevButton from "./SlidePrevButton";
import SlideNextButton from "./SlideNextButton";

const DaySelector = ({ selectedDate, setSelectedDate, totalSlots }) => {
  const date = startOfDay(new Date());
  const dateItems = [];

  for (let i = 0; i < 7; i++) {
    dateItems.push(add(date, { days: i }));
  }

  const customDateFormat = (day) => {
    if (isEqual(date, day)) {
      return "Today";
    } else if (isEqual(date, add(day, { days: -1 }))) {
      return "Tommorrow";
    } else {
      return format(day, "E, d LLL");
    }
  };

  const handleClick = (day) => {
    setSelectedDate(day);
  };

  return (
    <>
      <Stack pt={3} sx={{ position: "relative" }}>
        <Divider sx={{ m: 3 }} />
        <Swiper
          slidesPerView={4}
          loop={false}
          spaceBetween={11}
          className={styles.swiper}
          breakpoints={{
            767: {
              spaceBetween: 30,
              slidesPerView: 3,
            },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
            }}
          >
            <SlidePrevButton />
          </Box>
          <Box
            sx={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
            }}
          >
            <SlideNextButton />
          </Box>
          {dateItems.map((day, index) => (
            <SwiperSlide key={index} className={styles.swiperSlides}>
              <Stack
                sx={{ textAlign: "center", cursor: "pointer" }}
                onClick={() => handleClick(day)}
              >
                <Typography
                  sx={{
                    fontWeight: isEqual(day, selectedDate) ? 700 : 400,
                    fontSize: {
                      xs: 11,
                      md: 16,
                    },
                  }}
                >
                  {customDateFormat(day)}
                </Typography>
                <Typography
                  sx={{
                    fontSize: {
                      xs: 11,
                      md: 16,
                    },
                    color: "#01A400",
                  }}
                >
                  {`${totalSlots} Slots Available`}
                </Typography>
                <Box
                  sx={{
                    height: {
                      xs: "4px",
                      md: "5px",
                    },
                    width: {
                      xs: "1",
                      md: "250px",
                    },
                    position: "relative",
                    bottom: 0,
                    bgcolor: isEqual(day, selectedDate)
                      ? "#2AA7FF"
                      : "rgba(0, 0, 0, 0)",
                    left: 0,
                    zIndex: 999,
                    mt: "5px",
                    mx: "auto",
                  }}
                />
              </Stack>
            </SwiperSlide>
          ))}

        </Swiper>

      </Stack>
    </>
  );
};

export default DaySelector;
