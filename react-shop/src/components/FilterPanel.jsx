import { Button, Checkbox, FormControl, FormControlLabel, FormGroup, FormLabel, Paper, Slider, Stack, TextField, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { CATEGORIES, COLOURS, PRODUCTS } from "../data/products.js";
import { money } from "../format.js";
import { brand } from "../theme.js";
import ColourDot from "./ColourDot.jsx";

const heading = { color: "text.primary", fontWeight: 600, fontSize: "0.93rem", mb: 1 };
const toggle = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export default function FilterPanel({ filters, onChange, onClear }) {
  return (
    <Paper component="form" elevation={0} onSubmit={(e) => e.preventDefault()} sx={{ p: 3, bgcolor: brand.pink, borderRadius: "14px" }}>
      <Stack spacing={3}>
        <TextField type="search" size="small" label="Search" placeholder="Try “teal fringe”" value={filters.search} onChange={(e) => onChange("search", e.target.value)} />

        <FormControl component="fieldset">
          <FormLabel component="legend" sx={heading}>Type</FormLabel>
          <FormGroup>
            {Object.entries(CATEGORIES).map(([key, name]) => (
              <FormControlLabel
                key={key}
                label={`${name} (${PRODUCTS.filter((p) => p.category === key).length})`}
                control={<Checkbox size="small" checked={filters.categories.includes(key)} onChange={() => onChange("categories", toggle(filters.categories, key))} />}
              />
            ))}
          </FormGroup>
        </FormControl>

        <FormControl component="fieldset">
          <FormLabel component="legend" sx={heading}>Colour</FormLabel>
          <ToggleButtonGroup value={filters.colours} onChange={(e, colours) => onChange("colours", colours)} aria-label="Colour" sx={{ flexWrap: "wrap", gap: 0.5 }}>
            {Object.entries(COLOURS).map(([key, { name, hex }]) => (
              <ToggleButton key={key} value={key} aria-label={name} title={name} sx={{ p: 0.75, border: 0, "&.Mui-selected, &.Mui-selected:hover": { bgcolor: "transparent" } }}>
                <ColourDot hex={hex} size={32} selected={filters.colours.includes(key)} />
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </FormControl>

        <FormControl>
          <FormLabel id="price-label" sx={heading}>Price up to {money(filters.max)}</FormLabel>
          <Slider aria-labelledby="price-label" min={60} max={160} step={10} value={filters.max} onChange={(e, max) => onChange("max", max)} />
        </FormControl>

        <FormControlLabel label="Saved bags only" control={<Checkbox size="small" checked={filters.savedOnly} onChange={(e) => onChange("savedOnly", e.target.checked)} />} />
        <Button variant="outlined" onClick={onClear}>Clear filters</Button>
      </Stack>
    </Paper>
  );
}
