import { ImageOutlined } from "@mui/icons-material";
import { Box, Button, InputBase, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { setPosts } from "../../state";
import { COMPOSER_ID, focusComposer } from "../../components/composerFocus";
import { dropArea } from "../../components/dropArea";
import SubmitButton from "../../components/SubmitButton";
import UserImage from "../../components/UserImage";
import WidgetWrapper from "../../components/WidgetWrapper";
import useApiFetch from "../../useApiFetch";
import {
  PICTURE_HINT,
  PICTURE_REFUSED,
  usePictureDrop,
  usePicturePreview,
} from "../../usePicture";
import useToast from "../../useToast";
import { API_URL } from "../../config";

/* eslint-disable react/prop-types */
const ErrorText = ({ children }) => (
  <Typography
    role="alert"
    variant="body2"
    color="error"
    fontWeight={600}
    mt="8px"
  >
    {children}
  </Typography>
);

const PictureDrop = ({ onPick }) => {
  const { getRootProps, getInputProps, problem } = usePictureDrop(onPick);

  return (
    <>
      <Box
        {...getRootProps({ role: "button" })}
        sx={{ ...dropArea, mt: "10px", padding: "22px", textAlign: "center" }}
      >
        <input {...getInputProps()} />
        <Typography>
          Drop an image here, or{" "}
          <Box component="b" fontWeight={600} color="link">
            choose a file
          </Box>
        </Typography>
        <Typography variant="body2">{PICTURE_HINT}</Typography>
      </Box>
      {problem && <ErrorText>{problem}</ErrorText>}
    </>
  );
};

// "onPosted" gets the new post's id
const MyPostWidget = ({ onPosted }) => {
  const dispatch = useDispatch();
  const apiFetch = useApiFetch();
  const toast = useToast();
  const navigate = useNavigate();
  const { state: arrival } = useLocation();
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [isPicking, setIsPicking] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [error, setError] = useState("");
  const imageButton = useRef(null);
  const preview = usePicturePreview(image);
  const token = useSelector((state) => state.token);
  const { _id, firstName, lastName, picturePath } = useSelector(
    (state) => state.user
  );

  // The Post tab on another page leads here, ready to type
  useEffect(() => {
    if (!arrival?.write) return;
    focusComposer();
    navigate(".", { replace: true, state: null });
  }, [arrival, navigate]);

  const chooseImage = (file) => {
    setImage(file);
    setIsPicking(false);
    setError("");
    // The control that was just used is gone; stay near it
    imageButton.current.focus();
  };

  const handlePost = async (event) => {
    event.preventDefault();
    if (isPosting) return;
    setIsPosting(true);
    setError("");

    const formData = new FormData();
    formData.append("description", text.trim());
    if (image) formData.append("picture", image);

    try {
      const response = await apiFetch(`${API_URL}/posts`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!response.ok) {
        // Keep the draft. Sending a refused picture again would not help
        setError(
          response.status === 400 && image
            ? PICTURE_REFUSED
            : "Your post wasn't sent. Your text is still here, so try again."
        );
        return;
      }
      // The reply holds everyone's posts; ids sort by age
      const posts = await response.json();
      const ownIds = posts
        .filter((post) => post.userId === _id)
        .map((post) => post._id)
        .sort();
      dispatch(setPosts({ posts }));
      onPosted?.(ownIds.at(-1));
      setText("");
      setImage(null);
      setIsPicking(false);
      toast("Posted");
    } catch (failure) {
      if (!failure.isSessionExpired)
        setError("Your post wasn't sent. Your text is still here, so try again.");
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <WidgetWrapper
      component="form"
      onSubmit={handlePost}
      sx={{
        border: "1.5px solid transparent",
        transition: (theme) => theme.transitions.create("border-color"),
        "&:focus-within": { borderColor: "focus" },
      }}
    >
      <Box display="flex" alignItems="flex-start" gap="14px">
        <UserImage
          image={picturePath}
          name={`${firstName} ${lastName}`}
          size={48}
        />
        <InputBase
          multiline
          fullWidth
          id={COMPOSER_ID}
          placeholder="What's on your mind?"
          value={text}
          readOnly={isPosting}
          onChange={(event) => setText(event.target.value)}
          inputProps={{ "aria-label": "Write a post" }}
          sx={{ padding: "10px 0", fontSize: "1.125rem", lineHeight: 1.5 }}
        />
      </Box>

      {image && preview && (
        <Box position="relative" mt="10px">
          <Box
            component="img"
            src={preview}
            alt={image.name}
            sx={{
              display: "block",
              width: "100%",
              height: 300,
              objectFit: "cover",
              borderRadius: "16px",
            }}
          />
          {!isPosting && (
            <Button
              variant="outlined"
              onClick={() => chooseImage(null)}
              sx={{
                position: "absolute",
                top: 12,
                right: 12,
                backgroundColor: "background.paper",
              }}
            >
              Remove
            </Button>
          )}
        </Box>
      )}
      {isPicking && !isPosting && <PictureDrop onPick={chooseImage} />}
      {error && <ErrorText>{error}</ErrorText>}

      <Box display="flex" justifyContent="space-between" mt="8px">
        <Button
          ref={imageButton}
          aria-expanded={isPicking}
          onClick={() => setIsPicking(!isPicking)}
          startIcon={<ImageOutlined />}
          sx={{ ml: "-12px" }}
        >
          Add image
        </Button>
        <SubmitButton
          isBusy={isPosting}
          busyLabel="Posting"
          disabled={!text.trim()}
        >
          Post
        </SubmitButton>
      </Box>
    </WidgetWrapper>
  );
};

export default MyPostWidget;
