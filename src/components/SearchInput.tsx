import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import type { SearchInputProps } from "../types/SearchInputProps";

export default function SearchInput({
  placeholder = "Search...",
  width = 400,
  onChange,
}: SearchInputProps) {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    if (onChange) onChange(e.target.value);
  };

  return (
    <TextField
      size="small"
      variant="outlined"
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      sx={{
        width,
        border: "1px solid #EAEAEA",
        borderRadius: 2,
        backgroundColor: "white",
        "& .MuiOutlinedInput-root": {
          "& fieldset": {
            border: "none",
          },
        },
        "& .MuiInputBase-input::placeholder": {
          opacity: 0.3,
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: "grey.600" }} />
          </InputAdornment>
        ),
      }}
    />
  );
}
