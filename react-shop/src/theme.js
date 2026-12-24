import { createTheme } from "@mui/material/styles";

export const brand = {
  cherry: "#7d1024",
  red: "#cb2a2f",
  pink: "#ffcedb",
  lavender: "#c4c6ff",
  cream: "#fdf8f2",
  rule: "#f9dbe1"
};

const serif = { fontFamily: '"Fraunces", Georgia, serif', fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.08 };

// Turns Material UI into the Zip look, so components need little styling of their own
const theme = createTheme({
  palette: {
    primary: { main: brand.cherry, contrastText: brand.cream },
    secondary: { main: brand.lavender, contrastText: brand.cherry },
    error: { main: brand.red },
    background: { default: brand.cream, paper: brand.cream },
    text: { primary: brand.cherry, secondary: brand.cherry },
    divider: "#e5b9c4"
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: '"Figtree", "Helvetica Neue", Arial, sans-serif',
    h1: { ...serif, fontSize: "clamp(2.5rem, 5vw, 4rem)" },
    h2: { ...serif, fontSize: "1.9rem" },
    h3: { ...serif, fontSize: "1.5rem" },
    subtitle1: { ...serif, fontSize: "1.5rem" },
    button: { fontWeight: 600, letterSpacing: "0.05em" }
  },
  components: {
    MuiCssBaseline: { styleOverrides: { ":focus-visible": { outline: `3px solid ${brand.cherry}`, outlineOffset: 3 } } },
    MuiButtonBase: { styleOverrides: { root: { "&.Mui-focusVisible": { outline: `3px solid ${brand.cherry}`, outlineOffset: 2 } } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 44 } } },
    MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: "#fff" }, notchedOutline: { borderColor: brand.cherry } } },
    MuiInputBase: { styleOverrides: { input: { "&::placeholder": { color: "#96606a", opacity: 1 } } } }
  }
});

export default theme;
