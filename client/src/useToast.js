import { createContext, useContext } from "react";

export const ToastContext = createContext(() => {});

// const toast = useToast(); toast("Posted"), or toast("Removed Ann", undo)
const useToast = () => useContext(ToastContext);

export default useToast;
