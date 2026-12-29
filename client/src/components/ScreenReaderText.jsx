import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

// Text that is read out but not shown
const ScreenReaderText = styled(Box)({
  position: "absolute",
  width: 1,
  height: 1,
  margin: 0,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
});

export default ScreenReaderText;
