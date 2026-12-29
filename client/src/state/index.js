import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "dark", // What new visitors see; a saved choice wins
  user: null,
  token: null,
  posts: [],
  isSessionExpired: false, // Explains on the log in page why you are there
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setMode: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    setLogin: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isSessionExpired = false;
    },
    setLogout: (state, action) => {
      state.user = null;
      state.token = null;
      state.posts = [];
      state.isSessionExpired = Boolean(action.payload?.isExpired);
    },
    setFriends: (state, action) => {
      // A reply can arrive after you logged out; nothing should be kept then
      if (state.user) state.user.friends = action.payload.friends;
    },
    setPosts: (state, action) => {
      if (!state.token) return; // Logged out before the reply came
      // Newest first: ids start with the creation time, so they sort by age
      state.posts = [...action.payload.posts].sort((a, b) =>
        a._id < b._id ? 1 : -1
      );
    },
    setPost: (state, action) => {
      const updatedPosts = state.posts.map((post) => {
        if (post._id === action.payload.post._id) return action.payload.post;
        return post;
      });
      state.posts = updatedPosts;
    },
  },
});

export const { setMode, setLogin, setLogout, setFriends, setPosts, setPost } =
  authSlice.actions;
export default authSlice.reducer;
