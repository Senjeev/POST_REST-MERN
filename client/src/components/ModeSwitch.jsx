import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setMode } from "../state";

// Named and drawn for what it does, not for the mode you are in
const ModeSwitch = () => {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.mode) === "dark";

  return (
    <IconButton
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={() => dispatch(setMode())}
    >
      {isDark ? <LightModeOutlined /> : <DarkModeOutlined />}
    </IconButton>
  );
};

export default ModeSwitch;
