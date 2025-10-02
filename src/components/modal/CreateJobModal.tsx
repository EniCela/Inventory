import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";
import CheckIcon from "@mui/icons-material/Check";
import theme from "../../styles/theme";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Jobsite } from "../../types/JobsType";
import { postApi } from "../../services/postApi";
import { categories } from "../../constant/Categories";
import GlobalButton from "../button/GlobalButton";

type CreateJobModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function CreateJobModal({ open, onClose }: CreateJobModalProps) {
  const [category, setCategory] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const navigate = useNavigate();
  const [, setOpenModal] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [name, setName] = useState("");

  const handleSave = async () => {
    if (!name.trim() || category.length === 0 || !status) {
      alert("Please fill in all required fields: Name, Category, and Status.");
      return;
    }
    const newJobsite: Omit<Jobsite, "id"> = {
      name,
      status:
        status === "completed"
          ? "Completed"
          : status === "inprogress"
          ? "In Progress"
          : "On Hold",
      category,
      inventory: [],
    };

    try {
      const createdJobsite = await postApi<Jobsite>("/jobsites", newJobsite);
      console.log("New jobsite created:", createdJobsite);

      setOpenModal(false);
      navigate("/jobs");
    } catch (error) {
      console.error("Error creating jobsite:", error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(0,0,0,0.1)",
          backdropFilter: "blur(5px)",
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          height: "30px",
          alignItems: "center",
          backgroundColor: "#F8F8FA",
        }}
      >
        <Typography fontWeight={600} fontSize={16}>
          Title
        </Typography>
        <CloseIcon sx={{ cursor: "pointer" }} onClick={onClose} />
      </DialogTitle>

      {/* Content */}
      <DialogContent>
        <Box display="flex" alignItems="center" mb={2} mt={2}>
          <InfoIcon sx={{ color: "#2196f3", mr: 1 }} />
          <Typography variant="body2">
            Informative piece of text that can be used regarding this modal.
          </Typography>
        </Box>

        {/* Name */}
        <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
          Name
        </Typography>
        <TextField
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          size="small"
          margin="dense"
          placeholder="Type the jobsite's name"
          InputLabelProps={{ shrink: false }}
          sx={{
            backgroundColor: "#F8F8FA",
            borderRadius: "6px",
            "& .MuiOutlinedInput-root": {
              "& fieldset": { border: "none" },
              "&:hover fieldset": { border: "none" },
              "&.Mui-focused fieldset": { border: "none" },
            },
          }}
        />

        <Box display="flex" gap={2} mb={2}>
          {/* Category */}
          <Box flex={1} display="flex" flexDirection="column">
            <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
              Category included
            </Typography>
            <TextField
              select
              fullWidth
              size="small"
              value={category}
              onChange={(e) => {
                const value =
                  typeof e.target.value === "string"
                    ? e.target.value.split(",")
                    : e.target.value;

                setCategory(value);
              }}
              label={
                category.length === categories.length
                  ? "All Categories Selected"
                  : "Select"
              }
              SelectProps={{
                multiple: true,
                renderValue: () => null,
              }}
              InputLabelProps={{
                sx: { color: "text.secondary", fontSize: 14, opacity: 0.5 },
                shrink: false,
              }}
              sx={{
                backgroundColor: "#F8F8FA",
                borderRadius: "6px",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { border: "none" },
                  "&:hover fieldset": { border: "none" },
                  "&.Mui-focused fieldset": { border: "none" },
                },
              }}
            >
              {categories.map((cat) => {
                const isSelected = category.includes(cat.value);
                return (
                  <MenuItem
                    key={cat.value}
                    value={cat.value}
                    onMouseEnter={() => setHovered(cat.value)}
                    onMouseLeave={() => setHovered(null)}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      "&.Mui-selected": {
                        backgroundColor: cat.color,
                        color: "white",
                      },
                      "&.Mui-selected:hover": {
                        backgroundColor: cat.color,
                        color: "white",
                      },
                      "&:hover": {
                        backgroundColor: cat.color,
                        color: "white",
                      },
                    }}
                  >
                    {cat.label}
                    {(isSelected || hovered === cat.value) && (
                      <CheckIcon fontSize="small" />
                    )}
                  </MenuItem>
                );
              })}
            </TextField>

            <Box display="flex" flexWrap="wrap" gap={1} mt={1}>
              {category.map((catValue) => {
                const cat = categories.find((c) => c.value === catValue);
                return (
                  <Box
                    key={catValue}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      px: 1.5,
                      py: 0.5,
                      borderRadius: "16px",
                      bgcolor: "white",
                      color: "black",
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor: cat?.color,
                        mr: 1,
                      }}
                    />

                    {cat?.label}

                    <CloseIcon
                      sx={{
                        ml: 1,
                        fontSize: 16,
                        cursor: "pointer",
                        backgroundColor: "red",
                        color: "white",
                      }}
                      onClick={() =>
                        setCategory((prev) =>
                          prev.filter((val) => val !== catValue)
                        )
                      }
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Status */}
          <Box flex={1} display="flex" flexDirection="column">
            <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
              Status
            </Typography>
            <TextField
              select
              fullWidth
              size="small"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              label={status ? "" : "Select Status"}
              SelectProps={{
                renderValue: (selected) => (
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor:
                          selected === "completed"
                            ? theme.palette.completed.main
                            : selected === "inprogress"
                            ? theme.palette.inprogress.main
                            : theme.palette.onroad.main,
                      }}
                    />
                    <Typography>
                      {selected === "completed"
                        ? "Completed"
                        : selected === "inprogress"
                        ? "In Progress"
                        : "On Hold"}
                    </Typography>
                  </Box>
                ),
              }}
              InputLabelProps={{
                sx: { color: "text.secondary", fontSize: 14, opacity: 0.5 },
              }}
              sx={{
                backgroundColor: "#F8F8FA",
                borderRadius: "6px",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { border: "none" },
                  "&:hover fieldset": { border: "none" },
                  "&.Mui-focused fieldset": { border: "none" },
                },
              }}
            >
              <MenuItem
                value="completed"
                sx={{
                  "&.Mui-selected": {
                    backgroundColor: theme.palette.completed.main,
                    color: "white",
                  },
                  "&.Mui-selected:hover": {
                    backgroundColor: theme.palette.completed.main,
                    color: "white",
                  },
                  "&:hover": {
                    backgroundColor: theme.palette.completed.main,
                    color: "white",
                  },
                }}
              >
                Completed
              </MenuItem>
              <MenuItem
                value="inprogress"
                sx={{
                  "&.Mui-selected": {
                    backgroundColor: theme.palette.inprogress.main,
                    color: "white",
                  },
                  "&.Mui-selected:hover": {
                    backgroundColor: theme.palette.inprogress.main,
                    color: "white",
                  },
                  "&:hover": {
                    backgroundColor: theme.palette.inprogress.main,
                    color: "white",
                  },
                }}
              >
                In Progress
              </MenuItem>
              <MenuItem
                value="onhold"
                sx={{
                  "&.Mui-selected": {
                    backgroundColor: theme.palette.onroad.main,
                    color: "white",
                  },
                  "&.Mui-selected:hover": {
                    backgroundColor: theme.palette.onroad.main,
                    color: "white",
                  },
                  "&:hover": {
                    backgroundColor: theme.palette.onroad.main,
                    color: "white",
                  },
                }}
              >
                On Hold
              </MenuItem>
            </TextField>
          </Box>
        </Box>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ pr: 3, mt: 8 }}>
        <GlobalButton
          endIcon={<CloseIcon />}
          onClick={() => {
            setName("");
            setCategory([]);
            setStatus("");
            setHovered(null);
            onClose();
          }}
          sx={{
            height: "30px",
            width: "auto",
            mb: 1,
            fontWeight: 400,
            backgroundColor: "#FE4C4A",
            "&:hover": {
              backgroundColor: "#EB4345",
            },
          }}
        >
          Cancel Changes
          <Box
            sx={{
              width: "1px",
              height: "100%",
              backgroundColor: "#EB4345",
              alignSelf: "stretch",
              ml: 1.5,
            }}
          />
        </GlobalButton>
        <GlobalButton
          endIcon={<CheckIcon />}
          onClick={handleSave}
          sx={{
            height: "30px",
            mb: 1,
            width: "auto",
            fontWeight: 400,
            backgroundColor: "#71CF48",
            "&:hover": {
              backgroundColor: "#68C142",
            },
          }}
        >
          Save Changes
          <Box
            sx={{
              width: "1px",
              height: "100%",
              backgroundColor: "#68C142",
              alignSelf: "stretch",
              ml: 1.5,
            }}
          />
        </GlobalButton>
      </DialogActions>
    </Dialog>
  );
}
