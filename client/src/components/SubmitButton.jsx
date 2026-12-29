import { Button, CircularProgress } from "@mui/material";

/* eslint-disable react/prop-types */
// A form's main button. While busy it keeps its look and focus; the form
// itself must ignore a second submit
const SubmitButton = ({ isBusy, busyLabel, children, ...props }) => (
  <Button
    variant="contained"
    type="submit"
    aria-disabled={isBusy}
    startIcon={
      isBusy && <CircularProgress aria-hidden="true" size={18} color="inherit" />
    }
    {...props}
  >
    {isBusy ? busyLabel : children}
  </Button>
);

export default SubmitButton;
