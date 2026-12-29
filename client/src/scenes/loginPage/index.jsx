import { Typography } from "@mui/material";
import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import * as yup from "yup";
import Column from "../../components/Column";
import DoorForm from "../../components/DoorForm";
import DoorLayout from "../../components/DoorLayout";
import FormField from "../../components/FormField";
import Notice from "../../components/Notice";
import TextLink from "../../components/TextLink";
import { API_URL } from "../../config";
import { setLogin } from "../../state";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Enter an email address like name@example.com.")
    .required("Enter your email address."),
  password: yup.string().required("Enter your password."),
});

const LoginPage = () => {
  const dispatch = useDispatch();
  // Set by the sign-up page
  const createdEmail = useLocation().state?.createdEmail;
  const isSessionExpired = useSelector((state) => state.isSessionExpired);

  // Formik's status holds what went wrong with the last attempt
  const login = async (values, { setStatus }) => {
    setStatus("");
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      // One message for both, so it doesn't reveal who has an account
      if (response.status === 400)
        return setStatus("That email and password don't match an account.");
      if (!response.ok)
        return setStatus(
          "We couldn't log you in. Something went wrong at our end, so try again in a moment."
        );
      const { user, token } = await response.json();
      // The app shows the feed as soon as someone is logged in
      dispatch(setLogin({ user, token }));
    } catch {
      setStatus(
        "We couldn't reach Postrest. Check your connection, then try again."
      );
    }
  };

  return (
    <DoorLayout>
      <Typography
        component="h1"
        variant="h1"
        sx={{
          m: { xs: "20px 0", sm: "26px 0 24px" },
          fontSize: { xs: "1.75rem", sm: "2.125rem" },
          textWrap: "balance",
        }}
      >
        The social media for sociopaths.
      </Typography>
      <Formik
        initialValues={{ email: createdEmail ?? "", password: "" }}
        validationSchema={schema}
        onSubmit={login}
      >
        {({ status }) => (
          <>
            {status ? (
              <Notice isError>{status}</Notice>
            ) : createdEmail ? (
              <Notice>Account created. Log in to start posting.</Notice>
            ) : (
              isSessionExpired && (
                <Notice>Your session ended. Log in to carry on.</Notice>
              )
            )}
            <DoorForm submitLabel="Log in" busyLabel="Logging in">
              <Column sx={{ gap: "16px" }}>
                <FormField
                  name="email"
                  type="email"
                  label="Email"
                  autoComplete="username"
                />
                <FormField
                  name="password"
                  type="password"
                  label="Password"
                  autoComplete="current-password"
                  autoFocus={Boolean(createdEmail)}
                />
              </Column>
            </DoorForm>
          </>
        )}
      </Formik>
      <Typography mt="18px">
        No account? <TextLink to="/register">Create one</TextLink>
      </Typography>
    </DoorLayout>
  );
};

export default LoginPage;
