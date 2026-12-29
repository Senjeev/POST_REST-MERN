import { Fade } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { EASE, menuEnter, toastEnter } from "./motion";

// Dusk colours. Documented in docs/ui-ux-redesign/07-design-system.md
const colors = {
  dark: {
    bg: "#17132A",
    panel: "#241E3F",
    raised: "#30284F",
    ink: "#F3EFFA",
    mute: "#B1A8C9",
    line: "#3B3260",
    field: "#7F759D",
    well: "#1D1834",
    select: "#352D56",
    accent: "#FFB07C",
    accentHover: "#FFC49C",
    link: "#FFB07C",
    like: "#FF7F9A",
    danger: "#FF9C93",
    dangerGround: "#46223B",
    noticeGround: "#2A3A52",
    focus: "#FFB07C",
    shadow: alpha("#080514", 0.5),
    door: alpha("#1D1834", 0.96),
    doorWash: alpha("#17132A", 0.24),
    toast: "#F3EFFA",
    toastInk: "#221A3D",
    toastAction: "#97400F",
  },
  light: {
    bg: "#EEEAF7",
    panel: "#FFFFFF",
    raised: "#FFFFFF",
    ink: "#221A3D",
    mute: "#5F5679",
    line: "#DAD2EA",
    field: "#857B9F",
    well: "#FFFFFF",
    select: "#E2DAF3",
    accent: "#FFA869",
    accentHover: "#FF964C",
    link: "#97400F",
    like: "#C21F4E",
    danger: "#B0212F",
    dangerGround: "#FCE7EA",
    noticeGround: "#E2EAF8",
    focus: "#5A3FC0",
    shadow: alpha("#342464", 0.2),
    door: alpha("#FFFFFF", 0.97),
    doorWash: alpha("#EEEAF7", 0.08),
    toast: "#2B2350",
    toastInk: "#F3EFFA",
    toastAction: "#FFB07C",
  },
};
const onAccent = "#2B1408";

const heading = { fontWeight: 600, letterSpacing: "-0.015em" };

// mui theme settings
export const themeSettings = (mode) => {
  const c = colors[mode];
  const focusRing = { outline: `3px solid ${c.focus}`, outlineOffset: 2 };

  return {
    palette: {
      mode,
      // Accent is a fill only: as text it is too pale, use "link" instead
      primary: {
        main: c.accent,
        dark: c.accentHover,
        contrastText: onAccent,
      },
      text: { primary: c.ink, secondary: c.mute, disabled: c.mute },
      background: { default: c.bg, paper: c.panel },
      divider: c.line,
      error: { main: c.danger, light: c.dangerGround },
      info: { main: c.link, light: c.noticeGround },
      action: { hover: c.select, selected: c.select },
      // Dusk's own colours, usable by name in sx: color: "link"
      raised: c.raised,
      well: c.well,
      select: c.select,
      field: c.field,
      link: c.link,
      like: c.like,
      focus: c.focus,
      door: c.door,
      doorWash: c.doorWash,
      toastAction: c.toastAction,
      lift: `0 18px 44px ${c.shadow}`,
    },
    breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1080, xl: 1536 } },
    typography: {
      fontFamily: 'Sora, "Segoe UI", Arial, sans-serif',
      h1: { ...heading, fontSize: "2.125rem", lineHeight: 1.18 },
      // "What happened" headings, and people's names in panels
      h3: { ...heading, fontSize: "1.375rem", lineHeight: 1.36 },
      h2: { ...heading, fontSize: "1.0625rem", lineHeight: 1.35 },
      body1: { fontSize: "1rem", lineHeight: 1.55 },
      body2: { fontSize: "0.875rem", lineHeight: 1.5 },
      button: { fontSize: "1rem", fontWeight: 600, textTransform: "none" },
    },
    // One curve for everything; 180ms for colours, 220ms for what appears
    transitions: {
      easing: { easeInOut: EASE, easeOut: EASE, easeIn: EASE, sharp: EASE },
      duration: {
        shortest: 180,
        shorter: 180,
        short: 180,
        standard: 180,
        enteringScreen: 220,
        leavingScreen: 220,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "a:focus-visible, [role=button]:focus-visible": focusRing,
          // Set by App.jsx while the mode changes
          "html[data-switching] *, html[data-switching] *::before, html[data-switching] *::after":
            { transition: "none !important" },
          "@media (prefers-reduced-motion: reduce)": {
            "*, *::before, *::after": {
              animationDuration: "1ms !important",
              animationIterationCount: "1 !important",
              transitionDuration: "1ms !important",
            },
          },
        },
      },
      MuiButtonBase: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
          root: { fontFamily: "inherit", "&.Mui-focusVisible": focusRing },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            minHeight: 46,
            padding: "0 20px",
            borderRadius: 16,
            transition: `background-color 180ms ${EASE}, border-color 180ms ${EASE}, color 180ms ${EASE}, transform 180ms ${EASE}`,
            "&:active": { transform: "scale(0.98)" },
          },
          contained: {
            "&.Mui-disabled": { backgroundColor: c.select, color: c.mute },
          },
          outlined: {
            borderColor: c.field,
            color: c.ink,
            "&:hover": { borderColor: c.field, backgroundColor: c.select },
          },
          text: {
            padding: "0 12px",
            color: c.link,
            "&:hover": { backgroundColor: c.select },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            width: 46,
            height: 46,
            borderRadius: 16,
            color: "inherit",
            "&:hover": { backgroundColor: c.select },
          },
        },
      },
      // Text boxes: the label sits above, and focus shows on the border
      MuiInputLabel: {
        defaultProps: { shrink: true },
        styleOverrides: {
          outlined: {
            position: "static",
            transform: "none",
            marginBottom: 6,
            fontSize: "0.875rem",
            fontWeight: 600,
            lineHeight: 1.5,
            color: c.ink,
            "&.Mui-focused, &.Mui-error": { color: c.ink },
          },
        },
      },
      MuiOutlinedInput: {
        defaultProps: { notched: false },
        styleOverrides: {
          root: {
            borderRadius: 10,
            backgroundColor: c.well,
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: c.ink },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: c.focus,
              borderWidth: 3,
            },
            "&.Mui-error .MuiOutlinedInput-notchedOutline": {
              borderColor: c.danger,
            },
          },
          notchedOutline: {
            top: 0,
            borderColor: c.field,
            borderWidth: 1.5,
            transition: `border-color 180ms ${EASE}`,
            "& legend": { display: "none" },
          },
          input: {
            height: 25,
            padding: "12.5px 14px",
            // Keeps the browser's autofill colour out of the design
            "&:-webkit-autofill": {
              WebkitBoxShadow: `0 0 0 100px ${c.well} inset`,
              WebkitTextFillColor: c.ink,
              caretColor: c.ink,
              borderRadius: 8,
            },
          },
        },
      },
      MuiInputBase: {
        styleOverrides: {
          input: { "&::placeholder": { color: c.mute, opacity: 1 } },
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: { margin: "6px 0 0", fontSize: "0.875rem", fontWeight: 600 },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
      MuiSkeleton: {
        styleOverrides: {
          root: { backgroundColor: c.select },
          // 1.4s to fade, 1.4s to come back
          pulse: { animationDuration: "2.8s", animationDelay: "0s" },
        },
      },
      MuiCircularProgress: {
        defaultProps: { disableShrink: true },
        styleOverrides: { root: { animationDuration: "0.8s" } },
      },
      // Messages use the other mode's colours, so they stand out from the page
      MuiSnackbarContent: {
        styleOverrides: {
          root: {
            flexGrow: "0 !important",
            minWidth: "0 !important",
            minHeight: 54,
            padding: "4px 8px 4px 20px",
            borderRadius: 16,
            backgroundColor: c.toast,
            color: c.toastInk,
            fontSize: "1rem",
            boxShadow: `0 18px 44px ${c.shadow}`,
            ...toastEnter,
          },
          message: { paddingRight: 12 },
          action: { margin: "0 0 0 auto", padding: 0 },
        },
      },
      MuiMenu: {
        defaultProps: { TransitionComponent: Fade, transitionDuration: 220 },
        styleOverrides: {
          paper: {
            backgroundColor: c.raised,
            border: `1px solid ${c.line}`,
            borderRadius: 16,
            boxShadow: `0 18px 44px ${c.shadow}`,
            ...menuEnter,
          },
          list: { padding: 8 },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            // Doubled to outrank MUI's own shorter rows above phone size
            "&&": { minHeight: 46 },
            borderRadius: 10,
            "&.Mui-focusVisible": {
              backgroundColor: c.select,
              outlineOffset: -3,
            },
            "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible":
              { backgroundColor: c.select },
          },
        },
      },
    },
  };
};
