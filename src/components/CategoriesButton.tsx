import { Button, Box } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import type { CategoryOptionProps } from "../types/CategorySelectProps";

export default function CategoryOption({
  value,
  label,
  color,
  isSelected,
  onSelect,
}: CategoryOptionProps) {
  return (
    <Button
      onClick={() => onSelect(value)}
      fullWidth
      sx={{
        position: "relative",
        backgroundColor: isSelected ? color : "#F8F8FA",
        color: isSelected ? "white" : "text.primary",
        "&:hover": {
          backgroundColor: color,
          color: "white",
        },
        textTransform: "none",
        justifyContent: "center",
      }}
    >
      {label}
      {isSelected && (
        <Box
          data-testid="check-icon"
          sx={{
            position: "absolute",
            right: 8,
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <CheckIcon fontSize="small" />
        </Box>
      )}
    </Button>
  );
}
