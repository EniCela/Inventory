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
import { useState, useEffect } from "react";
import type { Jobsite } from "../../types/JobsType";
import { putApi } from "../../services/putApi";
import { useJobsiteStore } from "../../store/GlobalStore";
import type { EditItemJobsModalProps } from "../../types/EditItemJobsModalProps";
import GlobalButton from "../button/GlobalButton";

export default function EditItemJobsModal({
  open,
  onClose,
  row,
  service,
}: EditItemJobsModalProps) {
  const [item, setItem] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState<number | string>("");
  const { jobsites, update } = useJobsiteStore();

  useEffect(() => {
    if (row) {
      setItem(row.item || "");
      setQuantity(row.quantity || "");
      setDescription(row.description || "");
      setNotes(row.notes || "");
    }
  }, [row]);

  const handleItemChange = (value: string) => {
    setItem(value);
    const selected = service.find((s) => s.item === value);
    if (selected) {
      setQuantity(selected.quantity);
      setDescription(selected.description || "");
      setNotes(selected.notes || "");
    }
  };

  const handleSave = async () => {
    if (!row) return;

    const jobsite = jobsites.find((j) =>
      j.inventory.some((inv) => inv.id === row.id)
    );
    if (!jobsite) {
      console.error("Jobsite not found for this inventory item");
      return;
    }
    const updatedInventory = jobsite.inventory.map((inv) =>
      inv.id === row.id
        ? {
            ...inv,
            item,
            quantity: Number(quantity),
            description,
            notes,
          }
        : inv
    );
    const updatedJobsite: Jobsite = {
      ...jobsite,
      inventory: updatedInventory,
    };
    try {
      await putApi<Jobsite>(`/jobsites/${jobsite.id}`, updatedJobsite);
      update(updatedJobsite);
      onClose();
    } catch (error) {
      console.error("Error updating item:", error);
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
          Edit Item
        </Typography>
        <CloseIcon sx={{ cursor: "pointer" }} onClick={onClose} />
      </DialogTitle>

      {/* Content */}
      <DialogContent>
        <Box display="flex" alignItems="center" mb={2} mt={2}>
          <InfoIcon sx={{ color: "#2196f3", mr: 1 }} />
          <Typography variant="body2">
            You can edit the item and save changes to the database.
          </Typography>
        </Box>

        <Box display="flex" gap={2} mb={2}>
          {/* Search & select item */}
          <Box flex={1} display="flex" flexDirection="column">
            <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
              Item
            </Typography>
            <TextField
              select
              fullWidth
              size="small"
              margin="dense"
              value={item}
              onChange={(e) => handleItemChange(e.target.value)}
              placeholder="Select Item"
              sx={{
                backgroundColor: "#F8F8FA",
                borderRadius: "6px",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { border: "none" },
                },
              }}
            >
              {service.map((s) => (
                <MenuItem key={s.id} value={s.item}>
                  {s.item}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {/* Quantity */}
          <Box flex={1} display="flex" flexDirection="column">
            <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
              Quantity
            </Typography>
            <TextField
              fullWidth
              size="small"
              margin="dense"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Quantity"
              sx={{
                backgroundColor: "#F8F8FA",
                borderRadius: "6px",
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { border: "none" },
                },
              }}
            />
          </Box>
        </Box>

        {/* Description */}
        <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
          Description
        </Typography>
        <TextField
          fullWidth
          size="small"
          margin="dense"
          multiline
          minRows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter description"
          sx={{
            backgroundColor: "#F8F8FA",
            borderRadius: "6px",
            "& .MuiOutlinedInput-root": {
              "& fieldset": { border: "none" },
            },
          }}
        />

        {/* Notes */}
        <Typography variant="body2" fontWeight={600} sx={{ ml: "13px" }}>
          Notes
        </Typography>
        <TextField
          fullWidth
          size="small"
          margin="dense"
          multiline
          minRows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter notes"
          sx={{
            backgroundColor: "#F8F8FA",
            borderRadius: "6px",
            "& .MuiOutlinedInput-root": {
              "& fieldset": { border: "none" },
            },
          }}
        />
      </DialogContent>
      {/* Actions */}
      <DialogActions sx={{ pr: 3 }}>
        <GlobalButton
          onClick={handleSave}
          endIcon={<CheckIcon />}
          sx={{
            height: "32px",
            width: "auto",
            fontWeight:400,
            mb: 1,
            borderRadius: "5px",
            backgroundColor: "#71CF48",
            "&:hover": { backgroundColor: "#68C142" },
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
