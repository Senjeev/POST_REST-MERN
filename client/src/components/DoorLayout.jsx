import { Box } from "@mui/material";
import dusk from "../assets/dusk.svg";
import { pageEnter } from "../motion";
import Wordmark from "./Wordmark";

// The frame for pages you see while logged out: one panel over a dusk scene
// eslint-disable-next-line react/prop-types
const DoorLayout = ({ width = 480, children }) => (
  <Box
    sx={{
      display: "grid",
      placeItems: "center",
      minHeight: "100vh",
      padding: { xs: "16px 12px", sm: "32px 20px" },
      position: "relative",
      isolation: "isolate",
      "&::before": {
        content: '""',
        position: "fixed",
        inset: 0,
        zIndex: -1,
        background: (theme) =>
          `linear-gradient(${theme.palette.doorWash}, ${theme.palette.doorWash}), url("${dusk}") center bottom / cover`,
      },
    }}
  >
    <Box
      sx={{
        width: "100%",
        maxWidth: width,
        padding: { xs: "26px 20px", sm: "40px" },
        borderRadius: { xs: "24px", sm: "28px" },
        backgroundColor: "door",
        boxShadow: (theme) => theme.palette.lift,
        ...pageEnter,
      }}
    >
      <header>
        <Wordmark />
      </header>
      <main>{children}</main>
    </Box>
  </Box>
);

export default DoorLayout;
