import { Link as MuiLink } from "@mui/material";
import { Link } from "react-router-dom";

// A link inside a sentence
const TextLink = (props) => (
  <MuiLink
    component={Link}
    color="link"
    sx={{ borderRadius: "4px", textUnderlineOffset: "3px" }}
    {...props}
  />
);

export default TextLink;
