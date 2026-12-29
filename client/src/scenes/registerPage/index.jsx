import { Box, Typography } from "@mui/material";
import { Formik } from "formik";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import DoorForm from "../../components/DoorForm";
import DoorLayout from "../../components/DoorLayout";
import FormField from "../../components/FormField";
import Notice from "../../components/Notice";
import TextLink from "../../components/TextLink";
import { API_URL } from "../../config";
import PictureField from "./PictureField";

const schema = yup.object().shape({
  picture: yup.mixed().required("Choose a picture."),
  firstName: yup.string().required("Enter your first name."),
  lastName: yup.string().required("Enter your last name."),
  location: yup.string().required("Enter where you live."),
  occupation: yup.string().required("Enter what you do."),
  email: yup
    .string()
    .email("Enter an email address like name@example.com.")
    .required("Enter your email address."),
  password: yup.string().required("Choose a password."),
});

const initialValues = {
  picture: "",
  firstName: "",
  lastName: "",
  location: "",
  occupation: "",
  email: "",
  password: "",
};

const RegisterPage = () => {
  const navigate = useNavigate();

  // Problems the server finds go in Formik's status:
  // { notice } for the form, or the email or picture it turned down
  const register = async (values, { setStatus }) => {
    setStatus({});
    const formData = new FormData();
    for (const name in values) formData.append(name, values[name]);
    formData.append("picturePath", values.picture.name);

    let response;
    try {
      response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        body: formData,
      });
    } catch {
      return setStatus({
        notice:
          "Your account wasn't created. Check your connection, then try again.",
      });
    }

    if (response.ok)
      return navigate("/", {
        replace: true,
        state: { createdEmail: values.email },
      });
    if (response.status === 409)
      return setStatus({ takenEmail: values.email });
    // The server only answers 400 when it can't accept the picture
    if (response.status === 400)
      return setStatus({ refusedPicture: values.picture });
    setStatus({
      notice:
        response.status === 502
          ? "Your account wasn't created because the picture couldn't be saved. Try again in a moment."
          : "Your account wasn't created. Something went wrong at our end, so try again in a moment.",
    });
  };

  return (
    <DoorLayout width={620}>
      <Typography
        component="h1"
        variant="h1"
        sx={{ m: "18px 0 6px", fontSize: { xs: "1.5rem", sm: "1.75rem" } }}
      >
        Create your account
      </Typography>
      <Typography color="text.secondary">
        Your picture, name, location and occupation appear on your profile.
      </Typography>
      <Formik
        initialValues={initialValues}
        initialStatus={{}}
        validationSchema={schema}
        onSubmit={register}
      >
        {({ status, values }) => (
          <DoorForm submitLabel="Create account" busyLabel="Creating account">
            <PictureField
              name="picture"
              isRefused={
                Boolean(values.picture) &&
                values.picture === status.refusedPicture
              }
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "16px",
                alignItems: "start",
                // On phones only the two names share a row
                "& > :nth-of-type(n + 3)": {
                  gridColumn: { xs: "span 2", sm: "auto" },
                },
              }}
            >
              <FormField
                name="firstName"
                label="First name"
                autoComplete="given-name"
              />
              <FormField
                name="lastName"
                label="Last name"
                autoComplete="family-name"
              />
              <FormField
                name="location"
                label="Location"
                autoComplete="address-level2"
              />
              <FormField
                name="occupation"
                label="Occupation"
                autoComplete="organization-title"
              />
              <FormField
                name="email"
                type="email"
                label="Email"
                autoComplete="email"
                problem={
                  values.email && values.email === status.takenEmail
                    ? "This email already has an account."
                    : undefined
                }
              />
              <FormField
                name="password"
                type="password"
                label="Password"
                autoComplete="new-password"
              />
            </Box>
            {status.notice && (
              <Box mt="18px" mb="-18px">
                <Notice isError>{status.notice}</Notice>
              </Box>
            )}
          </DoorForm>
        )}
      </Formik>
      <Typography mt="18px">
        Have an account? <TextLink to="/">Log in</TextLink>
      </Typography>
    </DoorLayout>
  );
};

export default RegisterPage;
