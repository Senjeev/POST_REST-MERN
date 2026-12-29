import { Link as MuiLink } from "@mui/material";
import { Link } from "react-router-dom";

// A person's name, leading to their profile
// eslint-disable-next-line react/prop-types
const PersonLink = ({ userId, children }) => (
  <MuiLink
    component={Link}
    to={`/profile/${userId}`}
    color="inherit"
    underline="hover"
    sx={{
      display: "inline-block",
      borderRadius: "4px",
      fontWeight: 600,
      overflowWrap: "anywhere",
      textUnderlineOffset: "3px",
    }}
  >
    {children}
  </MuiLink>
);

export default PersonLink;
