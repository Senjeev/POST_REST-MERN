import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

const WidgetWrapper = styled(Box)(({ theme }) => ({
  padding: 20,
  backgroundColor: theme.palette.background.paper,
  borderRadius: 24,
  [theme.breakpoints.down("sm")]: { padding: 16 },
}));

export default WidgetWrapper;
