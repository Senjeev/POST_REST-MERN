import { Box, Typography, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFriends } from "../../state";
import Friend from "../../components/Friend";
import WidgetWrapper from "../../components/WidgetWrapper";
import useApiFetch from "../../useApiFetch";
import { API_URL } from "../../config";

const FriendListWidget = ({ userId }) => {
  const dispatch = useDispatch();
  const apiFetch = useApiFetch();
  const { palette } = useTheme();
  const token = useSelector((state) => state.token);
  const { _id, friends: ownFriends } = useSelector((state) => state.user);
  const [profileFriends, setProfileFriends] = useState([]);
  // Someone else's list is only shown here, never saved as the user's own
  const isOwnList = userId === _id;
  const friends = isOwnList ? ownFriends : profileFriends;

  const getFriends = async () => {
    const response = await apiFetch(
      `${API_URL}/users/${userId}/friends`,
      {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    // An error response is not a friend list; saving it would crash the page
    if (!response.ok) return;
    const data = await response.json();
    if (isOwnList) dispatch(setFriends({ friends: data }));
    else setProfileFriends(data);
  };

  useEffect(() => {
    getFriends();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <WidgetWrapper>
      <Typography
        color={palette.neutral.dark}
        variant="h5"
        fontWeight="500"
        sx={{ mb: "1.5rem" }}
      >
        Friend List
      </Typography>
      <Box display="flex" flexDirection="column" gap="1.5rem">
        {friends.map((friend) => (
          <Friend
            key={friend._id}
            friendId={friend._id}
            name={`${friend.firstName} ${friend.lastName}`}
            subtitle={friend.occupation}
            userPicturePath={friend.picturePath}
          />
        ))}
      </Box>
    </WidgetWrapper>
  );
};

export default FriendListWidget;
