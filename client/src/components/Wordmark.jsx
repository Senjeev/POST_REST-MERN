import { Box } from "@mui/material";
import { Link } from "react-router-dom";

// The icon and name. A link when "to" is given
// eslint-disable-next-line react/prop-types
const Wordmark = ({ to }) => (
  <Box
    {...(to && { component: Link, to, "aria-label": "Postrest, go to the feed" })}
    sx={{
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      minHeight: 46,
      borderRadius: "10px",
      color: "text.primary",
      fontSize: "1.3125rem",
      fontWeight: 700,
      letterSpacing: "-0.03em",
      textDecoration: "none",
    }}
  >
    <img src="/mark.svg" alt="" width="28" height="28" />
    Postrest
  </Box>
);

export default Wordmark;
