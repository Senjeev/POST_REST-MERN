import {
  BrowserRouter,
  Navigate,
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import LoginPage from "./scenes/loginPage";
import { useEffect, useLayoutEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import PageBoundary from "./components/PageBoundary";
import ToastProvider from "./components/ToastProvider";
import lazyPage from "./lazyPage";
import { themeSettings } from "./theme";

const HomePage = lazyPage(() => import("./scenes/homePage"));
const ProfilePage = lazyPage(() => import("./scenes/profilePage"));
const RegisterPage = lazyPage(() => import("./scenes/registerPage"));
const NotFoundPage = lazyPage(() => import("./scenes/notFoundPage"));

// Opens each new page at its top; back and forward keep the browser's position
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}

function App() {
  const mode = useSelector((state) => state.mode);
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  // index.html sets the mode before the app starts; keep it in step afterwards
  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    dataset.mode = mode;
    // The theme turns transitions off while this is set, so that everything
    // changes colour together. Reading a style applies the new colours
    dataset.switching = "";
    getComputedStyle(document.body).color;
    delete dataset.switching;
  }, [mode]);
  const isAuth = Boolean(useSelector((state) => state.token));

  // Fetch the likely next pages early: the feed while you log in, then profiles
  useEffect(() => {
    HomePage.preload();
    if (isAuth) ProfilePage.preload();
  }, [isAuth]);

  return (
    <div className="app">
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <ScrollToTop />
          <ToastProvider>
            <PageBoundary>
              <Routes>
                {/* "replace" keeps the log in page out of the back button's way */}
                <Route
                  path="/"
                  element={isAuth ? <Navigate to="/home" replace /> : <LoginPage />}
                />
                <Route
                  path="/register"
                  element={
                    isAuth ? <Navigate to="/home" replace /> : <RegisterPage />
                  }
                />
                <Route
                  path="/home"
                  element={isAuth ? <HomePage /> : <Navigate to="/" replace />}
                />
                <Route
                  path="/profile/:userId"
                  element={isAuth ? <ProfilePage /> : <Navigate to="/" replace />}
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </PageBoundary>
          </ToastProvider>
        </ThemeProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
