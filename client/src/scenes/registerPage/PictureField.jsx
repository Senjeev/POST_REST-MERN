import { ImageOutlined } from "@mui/icons-material";
import { Avatar, Box, Typography } from "@mui/material";
import { useField } from "formik";
import { dropArea } from "../../components/dropArea";
import {
  PICTURE_HINT,
  PICTURE_REFUSED,
  usePictureDrop,
  usePicturePreview,
} from "../../usePicture";

/* eslint-disable react/prop-types */
// "isRefused" is true when the server turned down the chosen picture
const PictureField = ({ name, isRefused }) => {
  const [{ value }, { touched, error }, { setValue }] = useField(name);
  const preview = usePicturePreview(value);
  const { getRootProps, getInputProps, problem } = usePictureDrop(setValue);

  const message =
    problem || (isRefused && PICTURE_REFUSED) || (touched && error) || "";

  return (
    <Box
      {...getRootProps({
        role: "button",
        "aria-describedby": message
          ? "picture-hint picture-problem"
          : "picture-hint",
        "aria-labelledby": "picture-label",
        "data-invalid": Boolean(message),
      })}
      sx={{
        ...dropArea,
        display: "flex",
        alignItems: "center",
        gap: "16px",
        margin: "20px 0 18px",
        padding: "14px 16px",
        ...(message && { borderColor: "error.main" }),
      }}
    >
      <input {...getInputProps()} />
      <Avatar
        alt=""
        src={preview}
        sx={{
          width: 64,
          height: 64,
          bgcolor: "select",
          color: "text.primary",
          "& img": { objectPosition: "50% 20%" },
        }}
      >
        <ImageOutlined />
      </Avatar>
      <div>
        <Typography id="picture-label" color="text.primary" fontWeight={600}>
          {value ? "Change picture" : "Add your picture"}
        </Typography>
        <Typography id="picture-hint" variant="body2">
          {PICTURE_HINT}
        </Typography>
        {message && (
          <Typography
            id="picture-problem"
            role="alert"
            variant="body2"
            color="error"
            fontWeight={600}
          >
            {message}
          </Typography>
        )}
      </div>
    </Box>
  );
};

export default PictureField;
