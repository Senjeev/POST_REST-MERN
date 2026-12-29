import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import useApiFetch from "./useApiFetch";
import { API_URL } from "./config";

// Loads an API path and reports "loading", "ready", "notFound" or "error".
// onResult gets the data, or null when loading failed
const useApiLoad = (path, onResult) => {
  const apiFetch = useApiFetch();
  const token = useSelector((state) => state.token);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Turns false when the page has moved on, so a late reply is ignored
    let isCurrent = true;

    const load = async () => {
      setStatus("loading");
      let failure = "error";
      try {
        const response = await apiFetch(`${API_URL}${path}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.status === 404) failure = "notFound";
        if (!response.ok) throw new Error(`${path}: ${response.status}`);
        const data = await response.json();
        if (!isCurrent) return;
        onResult(data);
        setStatus("ready");
      } catch (error) {
        if (!isCurrent) return;
        if (failure === "error" && !error.isSessionExpired)
          console.error("Failed to load", error);
        onResult(null);
        setStatus(failure);
      }
    };
    load();

    return () => {
      isCurrent = false;
    };
  }, [path, attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  return { status, retry: () => setAttempt((count) => count + 1) };
};

export default useApiLoad;
