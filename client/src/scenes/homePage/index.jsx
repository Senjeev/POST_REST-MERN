import { useState } from "react";
import { useMediaQuery } from "@mui/material";
import { useSelector } from "react-redux";
import Column from "../../components/Column";
import PageLayout from "../../components/PageLayout";
import ScreenReaderText from "../../components/ScreenReaderText";
import SideColumn from "../../components/SideColumn";
import AdvertWidget from "../widgets/AdvertWidget";
import FriendListWidget from "../widgets/FriendListWidget";
import MyPostWidget from "../widgets/MyPostWidget";
import PostsWidget from "../widgets/PostsWidget";
import YouWidget from "../widgets/YouWidget";
import usePosts from "../../usePosts";

const HomePage = () => {
  const isWide = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const userId = useSelector((state) => state.user._id);
  const [newPostId, setNewPostId] = useState(null);
  const feed = usePosts();

  return (
    <PageLayout columns="minmax(0, 760px) 300px">
      <Column sx={{ gap: { xs: "14px", sm: "22px" } }}>
        <ScreenReaderText component="h1">Feed</ScreenReaderText>
        <MyPostWidget onPosted={setNewPostId} />
        <PostsWidget feed={feed} newPostId={newPostId} />
      </Column>
      {isWide && (
        <SideColumn
          component="aside"
          aria-label="You, your friends and a sponsor"
        >
          <YouWidget />
          <FriendListWidget userId={userId} />
          <AdvertWidget />
        </SideColumn>
      )}
    </PageLayout>
  );
};

export default HomePage;
