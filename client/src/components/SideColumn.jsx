import { styled } from "@mui/material/styles";
import Column from "./Column";

// The narrow column beside the posts on wide screens; it stays in view
const SideColumn = styled(Column)({
  position: "sticky",
  top: 84,
  // A long friend list scrolls by itself instead of running off screen
  maxHeight: "calc(100vh - 100px)",
  overflowY: "auto",
  borderRadius: 24,
});

export default SideColumn;
