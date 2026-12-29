import { keyframes } from "@mui/material/styles";

// Motion rules are in docs/ui-ux-redesign/09-animation-specification.md
export const EASE = "cubic-bezier(0.2, 0, 0, 1)";

const riseIn = (distance) =>
  keyframes({ from: { opacity: 0, transform: `translateY(${distance}px)` } });

export const pageEnter = { animation: `${riseIn(6)} 280ms ${EASE}` };
export const toastEnter = { animation: `${riseIn(20)} 220ms ${EASE}` };
export const menuEnter = {
  animation: `${keyframes({ from: { transform: "scale(0.96)" } })} 220ms ${EASE}`,
};
