import { Box } from "@mui/material";
import { useState } from "react";
import { pictureUrl } from "../../config";

const fill = { display: "block", width: "100%", height: "100%" };

/* eslint-disable react/prop-types */
// The picture on top of a post, in a frame that is there before it loads.
// Tall pictures are shown whole, over a soft copy of themselves
const PostPhoto = ({ picturePath, alt, isMissing, onMissing }) => {
  const [isTall, setIsTall] = useState(false);
  const src = pictureUrl(picturePath);

  const frame = {
    position: "relative",
    aspectRatio: { xs: isTall ? "4 / 5" : "4 / 3", sm: "16 / 10" },
    overflow: "hidden",
    borderRadius: "24px 24px 0 0",
    backgroundColor: "select",
  };

  if (isMissing)
    return (
      <Box
        sx={{
          ...frame,
          display: "grid",
          placeItems: "center",
          aspectRatio: "16 / 6",
          color: "text.secondary",
        }}
      >
        This photo isn&apos;t available
      </Box>
    );

  return (
    <Box sx={frame}>
      {isTall && (
        <Box
          component="img"
          src={src}
          alt=""
          sx={{
            ...fill,
            position: "absolute",
            inset: 0,
            objectFit: "cover",
            filter: "blur(28px) brightness(0.55)",
            transform: "scale(1.15)",
          }}
        />
      )}
      <Box
        component="img"
        loading="lazy"
        src={src}
        alt={alt}
        onLoad={({ target }) =>
          setIsTall(target.naturalWidth / target.naturalHeight < 1.2)
        }
        onError={onMissing}
        sx={{
          ...fill,
          position: "relative",
          objectFit: isTall ? "contain" : "cover",
        }}
      />
    </Box>
  );
};

export default PostPhoto;
