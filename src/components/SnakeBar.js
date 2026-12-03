import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function MySnackbar({ open, message }) {
  const vertical = "bottom";
  const horizontal = "right";

  return (
    <div>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        // onClose={handleClose}
        anchorOrigin={{ vertical, horizontal }}
      >
        <Alert
          //   onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: "100%", color: "white" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}
