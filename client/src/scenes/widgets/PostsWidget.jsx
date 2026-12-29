import { Button } from "@mui/material";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { focusComposer } from "../../components/composerFocus";
import ScreenReaderText from "../../components/ScreenReaderText";
import StatusMessage from "../../components/StatusMessage";
import PostSkeleton from "./PostSkeleton";
import PostWidget from "./PostWidget";

/* eslint-disable react/prop-types */
// Shows what usePosts loaded: everyone's posts, or those of "person".
// "newPostId" is the post just written here
const PostsWidget = ({ feed, person, newPostId }) => {
  const ownId = useSelector((state) => state.user._id);
  const { posts, status, retry } = feed;

  if (status === "loading")
    return (
      <>
        <ScreenReaderText role="status">Loading posts</ScreenReaderText>
        <PostSkeleton />
        <PostSkeleton />
      </>
    );

  if (posts.length === 0) {
    if (status !== "ready")
      return (
        <StatusMessage
          heading={person ? "These posts didn't load" : "The feed didn't load"}
          onRetry={retry}
        >
          Check your connection, then try again.
        </StatusMessage>
      );
    if (person && person._id !== ownId)
      return (
        <StatusMessage
          heading="Nothing posted yet"
          action={
            <Button variant="outlined" component={Link} to="/home">
              Go to feed
            </Button>
          }
        >
          {person.firstName} hasn&apos;t posted anything.
        </StatusMessage>
      );
    return (
      <StatusMessage
        heading="Nothing posted yet"
        action={
          <Button variant="contained" onClick={focusComposer}>
            Write a post
          </Button>
        }
      >
        Somebody has to go first. It may as well be you.
      </StatusMessage>
    );
  }

  return posts.map((post) => (
    <PostWidget
      key={post._id}
      post={post}
      isNew={post._id === newPostId}
      // A profile has its own button at the top
      canAddFriend={!person}
    />
  ));
};

export default PostsWidget;
