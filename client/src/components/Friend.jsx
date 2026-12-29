import { PersonAddOutlined, PersonRemoveOutlined } from "@mui/icons-material";
import { Box, IconButton, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import FlexBetween from "./FlexBetween.jsx";
import PersonLink from "./PersonLink.jsx";
import UserImage from "./UserImage.jsx";
import useFriend from "../useFriend";

/* eslint-disable react/prop-types */
// One row of a friend list. "isPlain" leaves out the add or remove button
const Friend = ({
  friendId,
  name,
  subtitle,
  userPicturePath,
  isPlain,
  onChange,
}) => {
  const isYou = useSelector((state) => state.user._id) === friendId;
  const { isFriend, setFriend } = useFriend(friendId, name);

  return (
    <FlexBetween gap="12px">
      <Box display="flex" alignItems="center" gap="12px" minWidth={0}>
        <UserImage image={userPicturePath} name={name} size={44} />
        <Box minWidth={0}>
          <PersonLink userId={friendId}>{name}</PersonLink>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>
      </Box>
      {!isYou && !isPlain && (
        <IconButton
          aria-label={
            isFriend ? `Remove ${name} from friends` : `Add ${name} as a friend`
          }
          onClick={() => {
            setFriend(!isFriend);
            onChange?.();
          }}
          sx={{
            flexShrink: 0,
            mr: "-8px",
            color: isFriend ? "text.secondary" : "link",
            "&:hover": isFriend && { color: "error.main", bgcolor: "error.light" },
          }}
        >
          {isFriend ? <PersonRemoveOutlined /> : <PersonAddOutlined />}
        </IconButton>
      )}
    </FlexBetween>
  );
};

export default Friend;
