import { useState } from "react";
import { Button, InputAdornment, TextField } from "@mui/material";
import { useField } from "formik";

/* eslint-disable react/prop-types */
// A Formik text box with its own message underneath.
// "problem" is a message from the server, shown when the text itself is fine
const FormField = ({ name, type = "text", problem, ...props }) => {
  const [field, { touched, error }] = useField(name);
  const [isShown, setIsShown] = useState(false);
  const isPassword = type === "password";
  const message = (touched && error) || problem;

  return (
    <TextField
      {...field}
      {...props}
      fullWidth
      type={isPassword && isShown ? "text" : type}
      error={Boolean(message)}
      helperText={message}
      slotProps={{
        input: isPassword
          ? {
              endAdornment: (
                <InputAdornment position="end" sx={{ mr: "-11px" }}>
                  <Button
                    aria-label={isShown ? "Hide password" : "Show password"}
                    onClick={() => setIsShown(!isShown)}
                    sx={{ minHeight: 44 }}
                  >
                    {isShown ? "Hide" : "Show"}
                  </Button>
                </InputAdornment>
              ),
            }
          : undefined,
      }}
    />
  );
};

export default FormField;
