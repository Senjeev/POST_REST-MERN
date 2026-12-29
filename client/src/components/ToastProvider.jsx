import { useCallback, useEffect, useState } from "react";
import { Button, Fade, Snackbar } from "@mui/material";
import { useSelector } from "react-redux";
import { ToastContext } from "../useToast";

// Short messages at the bottom of the screen, one at a time.
// It sits above the pages, so a message and its Undo outlive what caused them
// eslint-disable-next-line react/prop-types
const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({ id: 0, isOpen: false });

  const show = useCallback((message, onUndo) => {
    setToast(({ id }) => ({ id: id + 1, isOpen: true, message, onUndo }));
  }, []);
  const close = () => setToast((current) => ({ ...current, isOpen: false }));

  // An Undo must not outlive the login it belongs to
  const token = useSelector((state) => state.token);
  useEffect(close, [token]);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <Snackbar
        key={toast.id}
        open={toast.isOpen}
        message={toast.message}
        autoHideDuration={toast.onUndo ? 6000 : 3500}
        onClose={(event, reason) => {
          if (reason !== "clickaway") close();
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        TransitionComponent={Fade}
        action={
          toast.onUndo && (
            <Button
              onClick={() => {
                close();
                toast.onUndo();
              }}
              sx={{
                color: "toastAction",
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              Undo
            </Button>
          )
        }
        sx={{
          // Clear of the phone tab bar
          bottom: {
            xs: "calc(80px + env(safe-area-inset-bottom))",
            lg: "28px",
          },
        }}
      />
    </ToastContext.Provider>
  );
};

export default ToastProvider;
