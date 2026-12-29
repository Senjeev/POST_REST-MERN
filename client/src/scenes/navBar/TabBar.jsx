import { useState } from "react";
import {
  EditOutlined,
  HomeOutlined,
  PeopleOutlined,
  PersonOutlined,
} from "@mui/icons-material";
import { Box, ButtonBase } from "@mui/material";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { focusComposer } from "../../components/composerFocus";
import FriendsSheet from "./FriendsSheet";

const tab = {
  display: "grid",
  placeItems: "center",
  alignContent: "center",
  gap: "4px",
  minHeight: 64,
  color: "text.secondary",
  fontSize: "0.8125rem",
  fontWeight: 600,
  lineHeight: 1,
  "&[aria-current]": { color: "link" },
  "&.Mui-focusVisible": { outlineOffset: "-4px" },
};

// Navigation on phones and tablets, within reach of a thumb
const TabBar = () => {
  const navigate = useNavigate();
  const userId = useSelector((state) => state.user._id);
  const [isFriendsOpen, setIsFriendsOpen] = useState(false);

  return (
    <>
      <Box
        component="nav"
        aria-label="Main"
        sx={{
          position: "fixed",
          inset: "auto 0 0",
          zIndex: "appBar",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          paddingBottom: "env(safe-area-inset-bottom)",
          borderTop: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        <ButtonBase component={NavLink} to="/home" sx={tab}>
          <HomeOutlined />
          Feed
        </ButtonBase>
        <ButtonBase
          onClick={() => {
            // The composer looks for "write" when the feed opens
            if (!focusComposer()) navigate("/home", { state: { write: true } });
          }}
          sx={tab}
        >
          <EditOutlined />
          Post
        </ButtonBase>
        <ButtonBase
          aria-haspopup="dialog"
          onClick={() => setIsFriendsOpen(true)}
          sx={tab}
        >
          <PeopleOutlined />
          Friends
        </ButtonBase>
        <ButtonBase component={NavLink} to={`/profile/${userId}`} sx={tab}>
          <PersonOutlined />
          Profile
        </ButtonBase>
      </Box>
      <FriendsSheet
        isOpen={isFriendsOpen}
        onClose={() => setIsFriendsOpen(false)}
      />
    </>
  );
};

export default TabBar;
