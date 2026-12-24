import { Box, Button, Divider, Drawer, IconButton, Stack, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { money } from "../format.js";

function BagLine({ product, qty, onSetQty }) {
  return (
    <Box component="li" sx={{ display: "flex", alignItems: "center", gap: 1, py: 2 }}>
      <Box sx={{ flex: 1 }}>
        <Typography variant="h3">{product.name}</Typography>
        <Typography variant="body2">{money(product.price * qty)}</Typography>
      </Box>
      <Button variant="outlined" sx={{ minWidth: 44 }} aria-label={`One ${product.name} less`} onClick={() => onSetQty(product.id, qty - 1)}>−</Button>
      <Typography sx={{ minWidth: 24, textAlign: "center" }}>{qty}</Typography>
      <Button variant="outlined" sx={{ minWidth: 44 }} aria-label={`One ${product.name} more`} disabled={qty >= product.stock} onClick={() => onSetQty(product.id, qty + 1)}>+</Button>
    </Box>
  );
}

export default function BagDrawer({ open, lines, onClose, onSetQty }) {
  const total = lines.reduce((sum, { product, qty }) => sum + product.price * qty, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose} slotProps={{ paper: { "aria-labelledby": "bag-title", sx: { width: "min(420px, 100vw)", p: 3 } } }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
        <Typography id="bag-title" variant="h2">Your Bag</Typography>
        <IconButton onClick={onClose} aria-label="Close bag" color="primary"><CloseIcon /></IconButton>
      </Box>
      {lines.length === 0 ? (
        <Typography>Bags you add show up here.</Typography>
      ) : (
        <>
          <Stack component="ul" divider={<Divider component="li" aria-hidden="true" />} sx={{ listStyle: "none", p: 0, m: 0 }}>
            {lines.map((line) => <BagLine key={line.product.id} {...line} onSetQty={onSetQty} />)}
          </Stack>
          <Divider sx={{ borderColor: "primary.main", borderBottomWidth: 2, my: 2 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="subtitle1">Total</Typography>
            <Typography variant="subtitle1">{money(total)}</Typography>
          </Box>
        </>
      )}
    </Drawer>
  );
}
