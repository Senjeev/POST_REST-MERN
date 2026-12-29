// The dashed area for choosing a picture
export const dropArea = {
  width: "100%",
  minHeight: 50,
  padding: "12px 16px",
  border: "1.5px dashed",
  borderColor: "field",
  borderRadius: "16px",
  color: "text.secondary",
  cursor: "pointer",
  transition: (theme) =>
    theme.transitions.create(["border-color", "background-color", "color"]),
  "&:hover": {
    borderColor: "link",
    backgroundColor: "select",
    color: "text.primary",
  },
};
