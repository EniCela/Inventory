import { TextField } from "@mui/material";
import CategoryOption from "../CategoriesButton";
import type { CategorySelectProps } from "../../types/CategorySelectProps";

export default function CategorySelect({
  categories,
  selectedCategories,
  setSelectedCategories,
}: CategorySelectProps) {
  const handleSelect = (value: string) => {
    if (selectedCategories.includes(value)) {
      setSelectedCategories(selectedCategories.filter((v) => v !== value));
    } else {
      setSelectedCategories([...selectedCategories, value]);
    }
  };

  return (
    <TextField
      select
      fullWidth
      size="small"
      value={selectedCategories}
      label={
        selectedCategories.length === categories.length
          ? "All Categories Selected"
          : "Select"
      }
      SelectProps={{ multiple: true, renderValue: () => null }}
      InputLabelProps={{ sx: { color: "text.secondary", fontSize: 14, opacity: 0.5 }, shrink: false }}
      sx={{
        width:"100%",
        backgroundColor: "#F8F8FA",
        borderRadius: "6px",
        "& .MuiOutlinedInput-root": { "& fieldset": { border: "none" } },
      }}
    >
      {categories.map((cat) => (
        <CategoryOption
          key={cat.value}
          value={cat.value}
          label={cat.label}
          color={cat.color}
          isSelected={selectedCategories.includes(cat.value)}
          onSelect={handleSelect}
        />
      ))}
    </TextField>
  );
}


