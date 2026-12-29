import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";

// The same limits the server checks
const ACCEPT = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/gif": [".gif"],
  "image/webp": [".webp"],
};
const MAX_SIZE = 10 * 1024 * 1024;

export const PICTURE_HINT = "JPEG, PNG, GIF or WebP, up to 10 MB";
export const PICTURE_REFUSED =
  "That file can't be used. Choose a JPEG, PNG, GIF or WebP up to 10 MB.";

// Choosing one picture by click, keyboard or drop. "problem" says why the last
// file was refused
export const usePictureDrop = (onPick) => {
  const [problem, setProblem] = useState("");

  const dropzone = useDropzone({
    accept: ACCEPT,
    maxSize: MAX_SIZE,
    multiple: false,
    onDrop: ([file], refusals) => {
      if (file) {
        setProblem("");
        onPick(file);
      } else if (refusals.length > 1) setProblem("Choose one picture.");
      else if (refusals.length === 1) setProblem(PICTURE_REFUSED);
    },
  });

  return { ...dropzone, problem };
};

// An address for showing a chosen file before it is uploaded
export const usePicturePreview = (file) => {
  const [url, setUrl] = useState();

  useEffect(() => {
    if (!file) return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => {
      URL.revokeObjectURL(next);
      setUrl(undefined);
    };
  }, [file]);

  return url;
};
