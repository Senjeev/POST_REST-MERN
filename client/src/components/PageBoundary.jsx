import { Component, Suspense } from "react";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { useLocation } from "react-router-dom";
import DoorLayout from "./DoorLayout";

const appear = keyframes({ from: { opacity: 0 } });

// Waits a moment before it shows, so quick loads don't flicker
const PageLoading = () => (
  <Box
    role="status"
    aria-label="Loading page"
    sx={{
      display: "grid",
      placeItems: "center",
      minHeight: "100vh",
      color: "link",
      animation: `${appear} 200ms 300ms backwards`,
    }}
  >
    <CircularProgress aria-hidden="true" color="inherit" />
  </Box>
);

/* eslint-disable react/prop-types */
// Without this, a page whose code can't be fetched leaves the screen blank
class PageErrorCatcher extends Component {
  state = { hasFailed: false };

  static getDerivedStateFromError() {
    return { hasFailed: true };
  }

  render() {
    if (!this.state.hasFailed) return this.props.children;
    return (
      <DoorLayout>
        <Box role="alert" mt="26px">
          <Typography component="h1" variant="h3">
            This page didn&apos;t load
          </Typography>
          <Typography color="text.secondary" m="10px 0 20px">
            Check your connection, then reload.
          </Typography>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </Box>
      </DoorLayout>
    );
  }
}

// Goes around the pages: what shows while one loads, and when one can't.
// The key clears a failure when you move to another page
const PageBoundary = ({ children }) => (
  <PageErrorCatcher key={useLocation().pathname}>
    <Suspense fallback={<PageLoading />}>{children}</Suspense>
  </PageErrorCatcher>
);

export default PageBoundary;
