import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "./state";
import useApiLoad from "./useApiLoad";

// Loads everyone's posts, or one person's when "personId" is given
const usePosts = (personId) => {
  const dispatch = useDispatch();
  const allPosts = useSelector((state) => state.posts);
  const { status, retry } = useApiLoad(
    personId ? `/posts/${personId}/posts` : "/posts",
    (data) => dispatch(setPosts({ posts: data ?? [] }))
  );
  // After posting, the server replies with everyone's posts
  const posts = personId
    ? allPosts.filter((post) => post.userId === personId)
    : allPosts;

  return { posts, status, retry };
};

export default usePosts;
