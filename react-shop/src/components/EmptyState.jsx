import { Box, Button, Typography } from "@mui/material";
import { brand } from "../theme.js";

export default function EmptyState({ onClear }) {
  return (
    <Box sx={{ py: 8, px: 3, textAlign: "center", bgcolor: brand.pink, borderRadius: "14px" }}>
      <Typography variant="h2">No bags match those filters</Typography>
      <Typography sx={{ my: 2 }}>Try another colour or a higher price.</Typography>
      <Button variant="contained" onClick={onClear}>Clear filters</Button>
    </Box>
  );
}
