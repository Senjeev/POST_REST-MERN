import { useState } from "react";
import {
  HomeOutlined,
  LogoutOutlined,
  PersonOutlined,
} from "@mui/icons-material";
import {
  Box,
  Button,
  ListItemIcon,
  Menu,
  MenuItem,
  useMediaQuery,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { setLogout } from "../../state";
import ModeSwitch from "../../components/ModeSwitch";
import UserImage from "../../components/UserImage";
import Wordmark from "../../components/Wordmark";
import TabBar from "./TabBar";

const barButton = {
  color: "text.primary",
  "&:hover, &[aria-current]": { backgroundColor: "select" },
};

const AccountMenu = () => {
  const [anchor, setAnchor] = useState(null);
  const dispatch = useDispatch();
  const { _id, firstName, lastName, picturePath } = useSelector(
    (state) => state.user
  );
  const name = `${firstName} ${lastName}`;
  const close = () => setAnchor(null);

  return (
    <>
      <Button
        aria-label={`Account menu, ${name}`}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{
          ...barButton,
          minWidth: 0,
          minHeight: 50,
          gap: "10px",
          padding: { xs: "0 4px", sm: "0 12px 0 6px" },
        }}
      >
        <UserImage image={picturePath} name={name} size={38} />
        <Box
          component="span"
          sx={{
            display: { xs: "none", sm: "block" },
            maxWidth: 220,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </Box>
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { sx: { minWidth: 220, mt: "8px" } } }}
      >
        <MenuItem component={Link} to={`/profile/${_id}`} onClick={close}>
          <ListItemIcon>
            <PersonOutlined />
          </ListItemIcon>
          View profile
        </MenuItem>
        <MenuItem onClick={() => dispatch(setLogout())}>
          <ListItemIcon>
            <LogoutOutlined />
          </ListItemIcon>
          Log out
        </MenuItem>
      </Menu>
    </>
  );
};

const Navbar = () => {
  const userId = useSelector((state) => state.user._id);
  const isWide = useMediaQuery((theme) => theme.breakpoints.up("lg"));

  return (
    <>
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: "appBar",
          backgroundColor: "background.default",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            maxWidth: 1200,
            minHeight: { xs: 60, sm: 76 },
            margin: "0 auto",
            padding: { xs: "0 16px", sm: "0 24px" },
          }}
        >
          <Wordmark to="/home" />
          {isWide && (
            <Box component="nav" aria-label="Main" display="flex" gap="6px">
              <Button
                component={NavLink}
                to="/home"
                startIcon={<HomeOutlined />}
                sx={{ ...barButton, padding: "0 16px" }}
              >
                Feed
              </Button>
              <Button
                component={NavLink}
                to={`/profile/${userId}`}
                startIcon={<PersonOutlined />}
                sx={{ ...barButton, padding: "0 16px" }}
              >
                Profile
              </Button>
            </Box>
          )}
          <Box display="flex" alignItems="center" gap="6px" ml="auto">
            <ModeSwitch />
            <AccountMenu />
          </Box>
        </Box>
      </Box>
      {!isWide && <TabBar />}
    </>
  );
};

export default Navbar;
