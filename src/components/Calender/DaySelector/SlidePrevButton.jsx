import { IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { useSwiper } from "swiper/react";

const SlidePrevButton = () => {
  const swiper = useSwiper();

  return (
    <IconButton
      onClick={() => swiper.slidePrev()}
      sx={{
        width: 48,
        height: 48,
        color:'#2AA7FF',
        bgcolor: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        "&:hover": {
          bgcolor: "#fff",
        },
      }}
    >
      <ChevronLeftIcon />
    </IconButton>
  );
};

export default SlidePrevButton;