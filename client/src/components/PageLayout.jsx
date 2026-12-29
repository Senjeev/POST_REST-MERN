import { Box } from "@mui/material";
import { pageEnter } from "../motion";
import Navbar from "../scenes/navBar";

// The frame every logged-in page shares: top bar, then main content.
// "columns" are the grid columns on wide screens; below that it is one column
// eslint-disable-next-line react/prop-types
const PageLayout = ({ columns, maxWidth = 1200, children }) => (
  <>
    <Box
      component="a"
      href="#main"
      sx={{
        position: "absolute",
        left: "-999px",
        zIndex: 10,
        padding: "10px 14px",
        borderRadius: "10px",
        backgroundColor: "background.paper",
        color: "link",
        "&:focus": { left: 16, top: 12 },
      }}
    >
      Skip to content
    </Box>
    <Navbar />
    <Box
      component="main"
      id="main"
      tabIndex={-1}
      sx={{
        maxWidth,
        margin: "0 auto",
        // Below lg, leaves room for the tab bar at the bottom
        padding: { xs: "4px 12px 92px", sm: "8px 24px 104px", lg: "8px 24px 72px" },
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 760px)", lg: columns },
        justifyContent: { xs: "center", lg: "space-between" },
        gap: { xs: "14px", sm: "22px", lg: "32px" },
        alignItems: "start",
        outline: 0,
        // Keeps the sticky top bar from covering what the skip link leads to
        scrollMarginTop: 84,
        ...pageEnter,
      }}
    >
      {children}
    </Box>
  </>
);

export default PageLayout;
