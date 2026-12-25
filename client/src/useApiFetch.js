import { useDispatch } from "react-redux";
import { setLogout } from "./state";

// fetch for logged-in requests: an expired session returns to the login page
const useApiFetch = () => {
  const dispatch = useDispatch();

  return async (url, options) => {
    const response = await fetch(url, options);
    if (response.status === 401) {
      dispatch(setLogout());
      throw new Error("Session expired");
    }
    return response;
  };
};

export default useApiFetch;
