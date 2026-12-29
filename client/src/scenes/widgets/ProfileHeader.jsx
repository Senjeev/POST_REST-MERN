import {
  LocationOnOutlined,
  PeopleOutlined,
  PersonRemoveOutlined,
  WorkOutlineOutlined,
} from "@mui/icons-material";
import { Box, Button, Skeleton, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import ScreenReaderText from "../../components/ScreenReaderText";
import UserImage from "../../components/UserImage";
import WidgetWrapper from "../../components/WidgetWrapper";
import useFriend from "../../useFriend";
import { pictureUrl } from "../../config";

const coverHeight = { xs: 150, sm: 230 };
const portraitSize = { xs: 92, sm: 132 };

const frame = (hasCover) => ({
  "&&": { padding: 0 },
  overflow: "hidden",
  "& > .details": {
    display: "grid",
    gridTemplateColumns: {
      xs: "auto minmax(0, 1fr)",
      sm: "auto minmax(0, 1fr) auto",
    },
    alignItems: hasCover ? "end" : "center",
    gap: { xs: "14px", sm: "20px" },
    padding: hasCover
      ? { xs: "0 18px 18px", sm: "0 24px 24px" }
      : { xs: "18px", sm: "24px" },
  },
  "& .MuiAvatar-root": {
    width: portraitSize,
    height: portraitSize,
    fontSize: { xs: 33, sm: 48 },
    // Only the portrait overlaps the cover, with a border to lift it off
    ...(hasCover && {
      position: "relative",
      // Stays on the edge of the cover however many lines the text takes
      alignSelf: "start",
      mt: { xs: "-36px", sm: "-48px" },
      border: "5px solid",
      borderColor: "background.paper",
    }),
  },
});

/* eslint-disable react/prop-types */
const Fact = ({ icon: Icon, children }) => (
  <Box component="li" display="flex" alignItems="center" gap="8px" minWidth={0}>
    <Icon sx={{ fontSize: 20 }} />
    <Box component="span" minWidth={0} sx={{ overflowWrap: "anywhere" }}>
      {children}
    </Box>
  </Box>
);

// The top of a profile page. "coverPath" is the person's newest photo, shown
// blurred to set a mood; "isCoverPending" keeps its place while posts load
const ProfileHeader = ({ user, coverPath, isCoverPending }) => {
  const name = `${user.firstName} ${user.lastName}`;
  const you = useSelector((state) => state.user);
  const isYou = you._id === user._id;
  const { isFriend, setFriend } = useFriend(user._id, name);
  // Friendship goes both ways, so adding or removing someone changes theirs
  const friendCount = isYou
    ? you.friends.length
    : user.friends.filter((id) => id !== you._id).length + (isFriend ? 1 : 0);
  const hasCover = Boolean(coverPath) || isCoverPending;

  return (
    <WidgetWrapper
      component="section"
      aria-label="Profile"
      sx={frame(hasCover)}
    >
      {hasCover && (
        <Box height={coverHeight} overflow="hidden" bgcolor="select">
          {coverPath && (
            <Box
              component="img"
              src={pictureUrl(coverPath)}
              alt=""
              sx={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 35%",
                filter: "blur(14px)",
                transform: "scale(1.12)",
              }}
            />
          )}
        </Box>
      )}
      <div className="details">
        <UserImage image={user.picturePath} name={name} size={132} />
        <Box minWidth={0} pt={hasCover ? "14px" : 0}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "1.5625rem", sm: "2.125rem" },
              overflowWrap: "anywhere",
            }}
          >
            {name}
          </Typography>
          <Box
            component="ul"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: "2px 14px", sm: "4px 18px" },
              margin: "8px 0 0",
              padding: 0,
              listStyle: "none",
              color: "text.secondary",
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}
          >
            {user.location && (
              <Fact icon={LocationOnOutlined}>{user.location}</Fact>
            )}
            {user.occupation && (
              <Fact icon={WorkOutlineOutlined}>{user.occupation}</Fact>
            )}
            <Fact icon={PeopleOutlined}>
              {friendCount} {friendCount === 1 ? "friend" : "friends"}
            </Fact>
          </Box>
        </Box>
        {!isYou && (
          <Button
            variant={isFriend ? "outlined" : "contained"}
            startIcon={isFriend && <PersonRemoveOutlined />}
            onClick={() => setFriend(!isFriend)}
            sx={{ gridColumn: { xs: "1 / -1", sm: "auto" } }}
          >
            {isFriend ? "Remove friend" : "Add friend"}
          </Button>
        )}
      </div>
    </WidgetWrapper>
  );
};

// The shape of the header while the person loads
export const ProfileHeaderSkeleton = () => (
  <WidgetWrapper sx={frame(true)}>
    <ScreenReaderText role="status">Loading profile</ScreenReaderText>
    <Box height={coverHeight} bgcolor="select" />
    <div className="details" aria-hidden="true">
      <Box
        sx={{
          position: "relative",
          alignSelf: "start",
          mt: { xs: "-36px", sm: "-48px" },
          border: "5px solid",
          borderColor: "background.paper",
          borderRadius: "50%",
          backgroundColor: "background.paper",
        }}
      >
        <Skeleton
          variant="circular"
          sx={{
            width: { xs: 82, sm: 122 },
            height: { xs: 82, sm: 122 },
          }}
        />
      </Box>
      <Box pt="14px">
        <Skeleton
          variant="rounded"
          sx={{ maxWidth: 240, height: { xs: 28, sm: 38 } }}
        />
        <Skeleton
          variant="rounded"
          height={16}
          sx={{ maxWidth: 300, mt: "14px" }}
        />
      </Box>
    </div>
  </WidgetWrapper>
);

export default ProfileHeader;
