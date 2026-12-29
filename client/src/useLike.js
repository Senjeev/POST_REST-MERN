import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPost } from "./state";
import useApiFetch from "./useApiFetch";
import useToast from "./useToast";
import { API_URL } from "./config";

// Your like on a post. It shows at once and goes back if the server refuses
const useLike = (postId, likes) => {
  const dispatch = useDispatch();
  const apiFetch = useApiFetch();
  const toast = useToast();
  const token = useSelector((state) => state.token);
  const userId = useSelector((state) => state.user._id);
  const isSaved = Boolean(likes[userId]);
  // What you clicked, until the server has caught up; null when it has
  const [choice, setChoice] = useState(null);
  const latest = useRef(null);
  const isSending = useRef(false);

  const isLiked = choice ?? isSaved;
  const otherLikes = Object.keys(likes).length - (isSaved ? 1 : 0);

  const toggleLike = async () => {
    latest.current = !isLiked;
    setChoice(latest.current);
    if (isSending.current) return;
    isSending.current = true;
    try {
      // Each request flips the like, so send one at a time, and only as many
      // as it takes to end up where the last click left it
      let saved = isSaved;
      while (saved !== latest.current) {
        const response = await apiFetch(`${API_URL}/posts/${postId}/like`, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        });
        // An error response is not a post; saving it would break the feed
        if (!response.ok) throw new Error(`Like: ${response.status}`);
        dispatch(setPost({ post: await response.json() }));
        saved = !saved;
      }
    } catch (error) {
      if (!error.isSessionExpired)
        toast("Your like wasn't saved. Try again.");
    } finally {
      isSending.current = false;
      setChoice(null);
    }
  };

  return { isLiked, likeCount: otherLikes + (isLiked ? 1 : 0), toggleLike };
};

export default useLike;
