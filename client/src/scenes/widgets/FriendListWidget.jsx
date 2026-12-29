import { Typography } from "@mui/material";
import WidgetWrapper from "../../components/WidgetWrapper";
import FriendList from "./FriendList";

/* eslint-disable react/prop-types */
// "isStrip" lays the friends out in one row to swipe, for small screens
const FriendListWidget = ({ userId, isStrip }) => (
  <WidgetWrapper component="section" aria-label="Friends">
    <Typography variant="h2" mb={isStrip ? "10px" : "16px"}>
      Friends
    </Typography>
    <FriendList userId={userId} isStrip={isStrip} />
  </WidgetWrapper>
);

export default FriendListWidget;
