import { Box, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import PersonLink from "../../components/PersonLink";
import UserImage from "../../components/UserImage";
import WidgetWrapper from "../../components/WidgetWrapper";

// Who you are logged in as, beside the feed
const YouWidget = () => {
  const { _id, firstName, lastName, occupation, location, picturePath } =
    useSelector((state) => state.user);
  const name = `${firstName} ${lastName}`;

  return (
    <WidgetWrapper sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
      <UserImage image={picturePath} name={name} size={64} />
      <Box minWidth={0}>
        <Typography variant="h2">
          <PersonLink userId={_id}>{name}</PersonLink>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {occupation}
          <br />
          {location}
        </Typography>
      </Box>
    </WidgetWrapper>
  );
};

export default YouWidget;
