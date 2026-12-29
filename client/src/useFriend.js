import { useDispatch, useSelector } from "react-redux";
import { setFriends } from "./state";
import useApiFetch from "./useApiFetch";
import useToast from "./useToast";
import { API_URL } from "./config";

// People whose change is on its way. The server flips friendship each time it
// is asked, so asking twice would undo the first request
const pending = new Set();

// Whether someone is your friend, and a way to change it that offers Undo
const useFriend = (friendId, name) => {
  const dispatch = useDispatch();
  const apiFetch = useApiFetch();
  const toast = useToast();
  const userId = useSelector((state) => state.user?._id);
  const token = useSelector((state) => state.token);
  // Login returns friends as ids; the friend list request returns full objects
  const isFriend = useSelector((state) =>
    Boolean(
      state.user?.friends.some((friend) => (friend._id ?? friend) === friendId)
    )
  );

  const setFriend = async (isAdding) => {
    if (pending.has(friendId)) return;
    pending.add(friendId);
    try {
      const response = await apiFetch(`${API_URL}/users/${userId}/${friendId}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      // An error response is not a friend list; saving it would crash the page
      if (!response.ok) throw new Error(`Friend change: ${response.status}`);
      dispatch(setFriends({ friends: await response.json() }));
      toast(`${isAdding ? "Added" : "Removed"} ${name}`, () =>
        setFriend(!isAdding)
      );
    } catch (error) {
      if (!error.isSessionExpired)
        toast(`${name} wasn't ${isAdding ? "added" : "removed"}. Try again.`);
    } finally {
      pending.delete(friendId);
    }
  };

  return { isFriend, setFriend };
};

export default useFriend;
