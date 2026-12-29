import { Button, Typography } from "@mui/material";
import WidgetWrapper from "./WidgetWrapper";

/* eslint-disable react/prop-types */
// Stands in for content that is empty or could not be loaded: what happened,
// what to do, one button. Use component="h1" when it is all the page shows
const StatusMessage = ({
  heading,
  component = "h2",
  children,
  onRetry,
  action,
}) => (
  <WidgetWrapper
    role={onRetry ? "alert" : undefined}
    sx={{ padding: "52px 24px", textAlign: "center" }}
  >
    <Typography component={component} variant="h3">
      {heading}
    </Typography>
    <Typography
      color="text.secondary"
      sx={{ maxWidth: "38ch", margin: "10px auto 0" }}
    >
      {children}
    </Typography>
    {(action || onRetry) && (
      <div style={{ marginTop: 20 }}>
        {action ?? (
          <Button variant="contained" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    )}
  </WidgetWrapper>
);

export default StatusMessage;
