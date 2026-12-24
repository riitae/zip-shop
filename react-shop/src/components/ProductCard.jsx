import { Box, Button, Card, CardContent, CardMedia, Chip, IconButton, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { COLOURS } from "../data/products.js";
import { money } from "../format.js";
import ColourDot from "./ColourDot.jsx";

const TONES = { pink: "#ffe1e8", lavender: "#dfe0ff", peach: "#ffdcca", cream: "#f6ebe1" };

export default function ProductCard({ product, saved, onToggleSaved, onAdd }) {
  const { id, name, kind, price, colours, stock, photo, tone } = product;

  return (
    <Card elevation={0} sx={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", bgcolor: "transparent", overflow: "visible" }}>
      <CardMedia component="img" image={photo ? `./${photo}` : `./images/placeholder-${tone}.svg`} alt={`${name}, ${kind.toLowerCase()} in ${COLOURS[colours[0]].name.toLowerCase()}`} sx={{ bgcolor: TONES[tone], aspectRatio: "10 / 11", borderRadius: 1 }} />
      {stock < 5 && <Chip label={`Only ${stock} left`} color="primary" size="small" sx={{ position: "absolute", left: 10, top: 12 }} />}
      <IconButton onClick={() => onToggleSaved(id)} aria-pressed={saved} aria-label={`Save ${name}`} color="primary" sx={{ position: "absolute", right: 8, top: 8, width: 44, height: 44, bgcolor: "background.default", "&:hover": { bgcolor: "secondary.main" } }}>
        {saved ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
      </IconButton>

      <CardContent sx={{ px: 0, pt: 1.75, pb: "0 !important", flex: 1, display: "flex", flexDirection: "column" }}>
        <Typography variant="h3" component="h2">{name}</Typography>
        <Typography variant="body2" sx={{ mt: 0.5 }}>{kind}</Typography>
        <Box role="img" aria-label={`Colours: ${colours.map((c) => COLOURS[c].name).join(", ")}`} sx={{ display: "flex", gap: 0.75, my: 1.25 }}>
          {colours.map((c) => <ColourDot key={c} hex={COLOURS[c].hex} />)}
        </Box>
        <Box sx={{ mt: "auto", display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", alignItems: { xs: "stretch", sm: "center" }, gap: 1 }}>
          <Typography variant="subtitle1" component="span">{money(price)}</Typography>
          <Button variant="contained" onClick={() => onAdd(product)} aria-label={`Add to bag: ${name}`}>Add to bag</Button>
        </Box>
      </CardContent>
    </Card>
  );
}
