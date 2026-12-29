import { Avatar } from "@mui/material";
import { pictureUrl } from "../config";

// A round portrait, with initials when there is no picture or it won't load.
// It always sits beside the person's name, so screen readers skip it
// eslint-disable-next-line react/prop-types
const UserImage = ({ image, name = "", size = 60 }) => {
  const words = name.trim().split(/\s+/);
  const initials = [words[0], words.length > 1 ? words.at(-1) : ""]
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return (
    <Avatar
      aria-hidden="true"
      alt=""
      src={image ? pictureUrl(image) : undefined}
      sx={{
        width: size,
        height: size,
        bgcolor: "select",
        color: "text.primary",
        fontSize: size * 0.36,
        fontWeight: 600,
        // Most portraits have the face near the top
        "& img": { objectPosition: "50% 20%" },
      }}
    >
      {initials}
    </Avatar>
  );
};

export default UserImage;
