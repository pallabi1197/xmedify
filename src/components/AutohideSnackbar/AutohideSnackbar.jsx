import { Snackbar, Alert } from "@mui/material";

const AutohideSnackbar = ({ open, setOpen, message }) => {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert
        onClose={handleClose}
        severity="success"
        variant="filled"
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default AutohideSnackbar;