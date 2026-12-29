import { Close } from "@mui/icons-material";
import { Drawer, IconButton, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import FlexBetween from "../../components/FlexBetween";
import FriendList from "../widgets/FriendList";

/* eslint-disable react/prop-types */
// Your friends on small screens, where there is no side column
const FriendsSheet = ({ isOpen, onClose }) => {
  const userId = useSelector((state) => state.user._id);

  return (
    <Drawer
      anchor="bottom"
      open={isOpen}
      onClose={onClose}
      transitionDuration={260}
      // Following a link to someone's profile closes it too
      onClick={(event) => {
        if (event.target.closest("a")) onClose();
      }}
      PaperProps={{
        role: "dialog",
        "aria-modal": true,
        "aria-labelledby": "friends-sheet-title",
        sx: {
          maxWidth: 640,
          maxHeight: "80vh",
          margin: "0 auto",
          padding: "16px 20px 32px",
          borderRadius: "24px 24px 0 0",
        },
      }}
    >
      <FlexBetween mb="8px">
        <Typography id="friends-sheet-title" variant="h2">
          Friends
        </Typography>
        <IconButton aria-label="Close" onClick={onClose} sx={{ mr: "-8px" }}>
          <Close />
        </IconButton>
      </FlexBetween>
      {/* Closing on a removal uncovers the message with its Undo */}
      <FriendList userId={userId} onChange={onClose} />
    </Drawer>
  );
};

export default FriendsSheet;
