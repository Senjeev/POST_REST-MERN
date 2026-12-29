import { Button, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DoorLayout from "../../components/DoorLayout";
import PageLayout from "../../components/PageLayout";
import WidgetWrapper from "../../components/WidgetWrapper";

// Shown for any address the app doesn't know
const NotFoundPage = () => {
  const isAuth = Boolean(useSelector((state) => state.token));

  const message = (
    <>
      <Typography component="h1" variant="h3">
        Nobody here
      </Typography>
      <Typography color="text.secondary" m="10px 0 20px">
        There&apos;s no page at this address.
      </Typography>
      <Button variant="contained" component={Link} to={isAuth ? "/home" : "/"}>
        {isAuth ? "Go to feed" : "Log in"}
      </Button>
    </>
  );

  if (!isAuth)
    return (
      <DoorLayout>
        <div style={{ marginTop: 26 }}>{message}</div>
      </DoorLayout>
    );

  return (
    <PageLayout maxWidth={808}>
      <WidgetWrapper sx={{ padding: "52px 24px", textAlign: "center" }}>
        {message}
      </WidgetWrapper>
    </PageLayout>
  );
};

export default NotFoundPage;
