import { useState } from "react";
import { Button, useMediaQuery } from "@mui/material";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import FriendListWidget from "../widgets/FriendListWidget";
import MyPostWidget from "../widgets/MyPostWidget";
import PostSkeleton from "../widgets/PostSkeleton";
import PostsWidget from "../widgets/PostsWidget";
import ProfileHeader, {
  ProfileHeaderSkeleton,
} from "../widgets/ProfileHeader";
import Column from "../../components/Column";
import PageLayout from "../../components/PageLayout";
import SideColumn from "../../components/SideColumn";
import StatusMessage from "../../components/StatusMessage";
import useApiLoad from "../../useApiLoad";
import usePosts from "../../usePosts";

// eslint-disable-next-line react/prop-types
const Profile = ({ userId }) => {
  const isWide = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const [user, setUser] = useState(null);
  const [newPostId, setNewPostId] = useState(null);
  const isOwnProfile = useSelector((state) => state.user._id) === userId;

  const { status, retry } = useApiLoad(`/users/${userId}`, setUser);
  const feed = usePosts(userId);

  if (status === "notFound")
    return (
      <PageLayout maxWidth={808}>
        <StatusMessage
          component="h1"
          heading="We couldn't find that person"
          action={
            <Button variant="contained" component={Link} to="/home">
              Go to feed
            </Button>
          }
        >
          The account may have been removed, or the link is wrong.
        </StatusMessage>
      </PageLayout>
    );

  if (status === "error")
    return (
      <PageLayout maxWidth={808}>
        <StatusMessage
          component="h1"
          heading="This profile didn't load"
          onRetry={() => {
            retry();
            feed.retry();
          }}
        >
          Check your connection, then try again.
        </StatusMessage>
      </PageLayout>
    );

  return (
    <PageLayout columns="minmax(0, 760px) 300px">
      <Column sx={{ gap: { xs: "14px", sm: "22px" } }}>
        {user ? (
          <ProfileHeader
            user={user}
            coverPath={feed.posts.find((post) => post.picturePath)?.picturePath}
            isCoverPending={feed.status === "loading"}
          />
        ) : (
          <ProfileHeaderSkeleton />
        )}
        {!isWide && <FriendListWidget userId={userId} isStrip />}
        {user && isOwnProfile && <MyPostWidget onPosted={setNewPostId} />}
        {user ? (
          <PostsWidget feed={feed} person={user} newPostId={newPostId} />
        ) : (
          <PostSkeleton />
        )}
      </Column>
      {isWide && (
        <SideColumn component="aside" aria-label="Friends">
          <FriendListWidget userId={userId} />
        </SideColumn>
      )}
    </PageLayout>
  );
};

// The key gives each person a fresh page, so nobody else's details linger
const ProfilePage = () => {
  const { userId } = useParams();
  return <Profile key={userId} userId={userId} />;
};

export default ProfilePage;
