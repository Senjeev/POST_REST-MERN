import {
  ChatBubbleOutlineOutlined,
  DownloadOutlined,
  FavoriteBorderOutlined,
  FavoriteOutlined,
} from "@mui/icons-material";
import { Box, Button, ButtonBase, Collapse, Typography } from "@mui/material";
import { keyframes, styled } from "@mui/material/styles";
import { saveAs } from "file-saver";
import { useState } from "react";
import { useSelector } from "react-redux";
import PersonLink from "../../components/PersonLink";
import UserImage from "../../components/UserImage";
import WidgetWrapper from "../../components/WidgetWrapper";
import useFriend from "../../useFriend";
import useLike from "../../useLike";
import useToast from "../../useToast";
import { pictureUrl } from "../../config";
import { EASE } from "../../motion";
import PostPhoto from "./PostPhoto";

const glow = keyframes({ "25%": { opacity: 1 } });
const pop = keyframes({ "40%": { transform: "scale(1.28)" } });

// The edge that lights up once around a post you have just sent
const glowing = {
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "inherit",
    pointerEvents: "none",
    boxShadow: ({ palette }) =>
      `0 0 0 2px ${palette.primary.main}, 0 0 56px ${palette.primary.main}8C`,
    opacity: 0,
    animation: `${glow} 650ms ${EASE}`,
  },
};

const ActionButton = styled(ButtonBase)(({ theme }) => ({
  gap: 8,
  minWidth: 44,
  minHeight: 44,
  padding: "0 10px",
  borderRadius: 10,
  color: theme.palette.text.secondary,
  fontSize: "1rem",
  fontWeight: 600,
  fontVariantNumeric: "tabular-nums",
  transition: theme.transitions.create(["background-color", "color"]),
  "&:hover": {
    backgroundColor: theme.palette.select,
    color: theme.palette.text.primary,
  },
  "&[aria-pressed=true]": { color: theme.palette.like },
}));

// Older posts may have no date, but every id starts with its time in seconds
const postedAt = ({ _id, createdAt }) =>
  new Date(createdAt ?? parseInt(_id.slice(0, 8), 16) * 1000);

const formatDay = (date) =>
  date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year:
      date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });

/* eslint-disable react/prop-types */
const AddFriendButton = ({ userId, name }) => {
  const isYou = useSelector((state) => state.user._id) === userId;
  const { isFriend, setFriend } = useFriend(userId, name);
  if (isYou || isFriend) return null;

  return (
    <Button
      aria-label={`Add friend, ${name}`}
      onClick={() => setFriend(true)}
      sx={{ flexShrink: 0, minHeight: 44, ml: "auto", mr: "-8px" }}
    >
      Add friend
    </Button>
  );
};

const PostWidget = ({ post, isNew, canAddFriend }) => {
  const {
    _id,
    userId,
    description,
    location,
    picturePath,
    userPicturePath,
    likes = {},
    comments = [],
  } = post;
  const name = `${post.firstName} ${post.lastName}`;
  const date = postedAt(post);
  const toast = useToast();
  const { isLiked, likeCount, toggleLike } = useLike(_id, likes);
  const [isPopping, setIsPopping] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isPhotoMissing, setIsPhotoMissing] = useState(false);

  const handleDownload = async () => {
    try {
      const response = await fetch(pictureUrl(picturePath));
      // An error page would otherwise be saved as if it were the picture
      if (!response.ok) throw new Error(`Download: ${response.status}`);
      saveAs(await response.blob(), picturePath.split("/").pop());
      toast("Image downloaded");
    } catch {
      toast("The image didn't download. Try again.");
    }
  };

  return (
    <WidgetWrapper
      component="article"
      aria-label={`Post by ${name}`}
      sx={{ position: "relative", "&&": { padding: 0 }, ...(isNew && glowing) }}
    >
      {picturePath && (
        <PostPhoto
          picturePath={picturePath}
          alt={`Photo posted by ${name}`}
          isMissing={isPhotoMissing}
          onMissing={() => setIsPhotoMissing(true)}
        />
      )}
      <Box
        sx={{
          padding: { xs: "0 18px 8px", sm: "0 22px 12px" },
          pt: picturePath ? 0 : { xs: "18px", sm: "22px" },
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: picturePath ? "flex-end" : "center",
            gap: "12px",
            // Only the portrait overlaps the photo, with a border to lift it off
            ...(picturePath && {
              pt: "4px",
              "& > .MuiAvatar-root": {
                mt: "-14px",
                width: { xs: 60, sm: 66 },
                height: { xs: 60, sm: 66 },
                border: "4px solid",
                borderColor: "background.paper",
              },
            }),
          }}
        >
          <UserImage image={userPicturePath} name={name} size={48} />
          <Box minWidth={0}>
            <PersonLink userId={userId}>{name}</PersonLink>
            <Typography variant="body2" color="text.secondary">
              {location && `${location}, `}
              <Box
                component="time"
                dateTime={date.toISOString()}
                sx={{ whiteSpace: "nowrap" }}
              >
                {formatDay(date)}
              </Box>
            </Typography>
          </Box>
          {canAddFriend && <AddFriendButton userId={userId} name={name} />}
        </Box>

        <Typography
          sx={{
            mt: "14px",
            maxWidth: "62ch",
            overflowWrap: "anywhere",
            whiteSpace: "pre-line",
            // Words on their own are the whole post, so they are larger
            ...(picturePath
              ? { fontSize: { xs: "1.0625rem", sm: "1.125rem" } }
              : {
                  fontSize: { xs: "1.3125rem", sm: "1.4375rem" },
                  lineHeight: 1.4,
                  letterSpacing: "-0.01em",
                }),
          }}
        >
          {description}
        </Typography>

        <Box display="flex" gap="4px" m="10px -10px 0">
          <ActionButton
            aria-label={`Like, ${likeCount}`}
            aria-pressed={isLiked}
            onClick={() => {
              setIsPopping(!isLiked);
              toggleLike();
            }}
          >
            {isLiked ? (
              <FavoriteOutlined
                sx={isPopping ? { animation: `${pop} 240ms ${EASE}` } : undefined}
              />
            ) : (
              <FavoriteBorderOutlined />
            )}
            {likeCount}
          </ActionButton>
          <ActionButton
            aria-expanded={isCommentsOpen}
            disabled={comments.length === 0}
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
          >
            <ChatBubbleOutlineOutlined />
            {comments.length} {comments.length === 1 ? "comment" : "comments"}
          </ActionButton>
          {picturePath && !isPhotoMissing && (
            <ActionButton
              aria-label="Download image"
              onClick={handleDownload}
              sx={{ ml: "auto" }}
            >
              <DownloadOutlined />
            </ActionButton>
          )}
        </Box>

        <Collapse in={isCommentsOpen} timeout={220} unmountOnExit>
          <Box
            component="ul"
            sx={{
              margin: "10px 0 12px",
              padding: "8px 18px",
              listStyle: "none",
              borderRadius: "16px",
              backgroundColor: "background.default",
              "& li": { padding: "10px 0", overflowWrap: "anywhere" },
              "& li + li": { borderTop: "1px solid", borderColor: "divider" },
            }}
          >
            {comments.map((comment, index) => (
              <li key={index}>{comment}</li>
            ))}
          </Box>
        </Collapse>
      </Box>
    </WidgetWrapper>
  );
};

export default PostWidget;
