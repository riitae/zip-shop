import { Box } from "@mui/material";

export default function ColourDot({ hex, size = 16, selected = false }) {
  return (
    <Box
      component="span"
      sx={{ display: "block", width: size, height: size, borderRadius: "50%", border: "2px solid", borderColor: "primary.main", background: hex, boxShadow: selected ? "0 0 0 3px #fdf8f2, 0 0 0 5px #7d1024" : "none" }}
    />
  );
}
