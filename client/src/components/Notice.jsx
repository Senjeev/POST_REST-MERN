import { Box } from "@mui/material";

// A message about the whole form. It stays until something changes
// eslint-disable-next-line react/prop-types
const Notice = ({ isError = false, children }) => (
  <Box
    role={isError ? "alert" : "status"}
    sx={{
      padding: "12px 14px",
      marginBottom: "18px",
      borderRadius: "10px",
      backgroundColor: isError ? "error.light" : "info.light",
      color: isError ? "error.main" : "text.primary",
      fontWeight: isError ? 600 : 400,
    }}
  >
    {children}
  </Box>
);

export default Notice;
