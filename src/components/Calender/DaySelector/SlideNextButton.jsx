import { IconButton } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useSwiper } from "swiper/react";

const SlideNextButton = () => {
  const swiper = useSwiper();

  return (
    <IconButton
      onClick={() => swiper.slideNext()}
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
      <ChevronRightIcon />
    </IconButton>
  );
};

export default SlideNextButton;