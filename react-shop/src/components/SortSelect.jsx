import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

const OPTIONS = {
  favourites: "Favourites first",
  newest: "Newest",
  low: "Price, low to high",
  high: "Price, high to low",
  name: "Name"
};

export default function SortSelect({ value, onChange }) {
  return (
    <FormControl size="small" sx={{ minWidth: 190 }}>
      <InputLabel id="sort-label">Sort by</InputLabel>
      <Select labelId="sort-label" label="Sort by" value={value} onChange={(e) => onChange(e.target.value)}>
        {Object.entries(OPTIONS).map(([key, name]) => <MenuItem key={key} value={key}>{name}</MenuItem>)}
      </Select>
    </FormControl>
  );
}
