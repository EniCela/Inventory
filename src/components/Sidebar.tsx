import { Box, Button, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import CategoryOption from "./CategoriesButton";
import { categories } from "../constant/Categories";

interface Props {
  selectedCategories: string[];
  setSelectedCategories: (value: string[]) => void;
}

export default function Sidebar({ selectedCategories, setSelectedCategories }: Props) {
  const navigate = useNavigate();

  const handleSelect = (value: string) => {
    if (selectedCategories.includes(value)) {
      setSelectedCategories(selectedCategories.filter((v) => v !== value));
    } else {
      setSelectedCategories([...selectedCategories, value]);
    }
  };

  return (
    <Box
      width="350px"
      height="500px"
      bgcolor="white"
      border="1px solid #ddd"
      display="flex"
      flexDirection="column"
      borderRadius={3}
      m={1}
      sx={{ boxShadow: "0px 1px 4px rgba(0,0,0,0.16)" }}
    >
      <Box
        sx={{
          backgroundColor: "#F8F8FA",
          mt: 0,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
      >
        <Typography variant="subtitle1" fontWeight={600} px={2} py={1}>
          262 3rd Avenue, New York
        </Typography>
      </Box>
      <Box sx={{ flexGrow: 1, p: 2, display: "flex", flexDirection: "column", gap: 1 }}>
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
      </Box>
      <Button
        variant="contained"
        endIcon={<ArrowBackIcon />}
        sx={{
          mt: "auto",
          width: "150px",
          height: "32px",
          mb: 2,
          alignSelf: "center",
          bgcolor: "#1264A3",
        }}
        onClick={() => navigate(-1)}
      >
        Go Back
        <Box
          sx={{
            width: "1px",
            backgroundColor: "#0F5C97",
            alignSelf: "stretch",
            ml: 1.5,
          }}
        />
      </Button>
    </Box>
  );
}
