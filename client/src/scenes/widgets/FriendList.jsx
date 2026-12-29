import { Box, Button, Skeleton, Typography } from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFriends } from "../../state";
import Friend from "../../components/Friend";
import useApiLoad from "../../useApiLoad";

/* eslint-disable react/prop-types */
// "onChange" runs when someone is added or removed here. "isStrip" lays the
// friends out in one row to swipe
const FriendList = ({ userId, isStrip, onChange }) => {
  const dispatch = useDispatch();
  const you = useSelector((state) => state.user);
  const { _id, friends: ownFriends } = you;
  const [profileFriends, setProfileFriends] = useState([]);
  // Someone else's list is only shown here, never saved as the user's own
  const isOwnList = userId === _id;

  const { status, retry } = useApiLoad(`/users/${userId}/friends`, (data) => {
    if (!data) return;
    if (isOwnList) dispatch(setFriends({ friends: data }));
    else setProfileFriends(data);
  });

  const getFriends = () => {
    // Login returns friends as ids; those can't be shown until the list loads
    if (isOwnList) return ownFriends.filter((friend) => friend._id);
    if (status !== "ready") return [];
    // Friendship goes both ways: follow it when you add or remove this person
    const isFriend = ownFriends.some(
      (friend) => (friend._id ?? friend) === userId
    );
    if (!isFriend) return profileFriends.filter((friend) => friend._id !== _id);
    return profileFriends.some((friend) => friend._id === _id)
      ? profileFriends
      : [...profileFriends, you];
  };
  const friends = getFriends();

  if (friends.length > 0)
    return (
      <Box
        sx={
          isStrip
            ? {
                display: "flex",
                gap: "24px",
                // Runs to the panel's edges, with room for focus rings
                margin: { xs: "-6px -16px", sm: "-6px -20px" },
                padding: { xs: "6px 16px", sm: "6px 20px" },
                overflowX: "auto",
                "& > *": { flexShrink: 0, maxWidth: 260 },
              }
            : { display: "grid", gap: "16px" }
        }
      >
        {friends.map((friend) => (
          <Friend
            key={friend._id}
            friendId={friend._id}
            name={`${friend.firstName} ${friend.lastName}`}
            subtitle={friend.occupation}
            userPicturePath={friend.picturePath}
            isPlain={isStrip}
            onChange={onChange}
          />
        ))}
      </Box>
    );

  if (status === "loading")
    return (
      <Box display="grid" gap="16px" role="status" aria-label="Loading friends">
        {[1, 2, 3].map((row) => (
          <Box key={row} display="flex" alignItems="center" gap="12px">
            <Skeleton variant="circular" width={44} height={44} />
            <Skeleton variant="rounded" width="60%" height={16} />
          </Box>
        ))}
      </Box>
    );

  if (status === "ready")
    return (
      <Typography color="text.secondary">
        {isOwnList
          ? "No friends yet. Add someone from a post in the feed."
          : "No friends yet."}
      </Typography>
    );

  return (
    <Box role="alert">
      <Typography color="text.secondary">
        {isOwnList ? "Your friends didn't load." : "Their friends didn't load."}
      </Typography>
      <Button onClick={retry} sx={{ mt: "8px", ml: "-12px" }}>
        Try again
      </Button>
    </Box>
  );
};

export default FriendList;
