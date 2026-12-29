import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

// Panels under each other, evenly spaced
const Column = styled(Box)({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: 20,
});

export default Column;
