import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import EditItemJobsModal from "./modal/EditItemJobsModal";
import type { InventoryItem } from "../types/JobsType";

interface ServiceDataGridProps {
  service: InventoryItem[];
}

export default function ServiceDataGrid({ service }: ServiceDataGridProps) {
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<InventoryItem | null>(null);

  const handleOpen = (row: InventoryItem) => {
    setSelectedRow(row);
    setOpen(true);
  };

  const handleClose = () => {
    setSelectedRow(null);
    setOpen(false);
  };

  if (!service || service.length === 0) return null;

  return (
    <>
      <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
        <Table>
          {/* Header */}
          <TableHead
            sx={{
              "& .MuiTableCell-root": {
                borderBottom: "none",
                borderTop: "none",
              },
            }}
          >
            <TableRow sx={{ backgroundColor: "white", border: "none" }}>
              <TableCell sx={{ fontWeight: "600" }}>Nr.</TableCell>
              <TableCell sx={{ fontWeight: "600" }}>Item</TableCell>
              <TableCell sx={{ fontWeight: "600" }}>Quantity</TableCell>
              <TableCell sx={{ fontWeight: "600" }}>Description</TableCell>
              <TableCell sx={{ fontWeight: "600" }}>Notes</TableCell>
            </TableRow>
          </TableHead>

          {/* Body */}
          <TableBody>
            {service.map((row, index) => (
              <TableRow
                key={row.id}
                onDoubleClick={() => handleOpen(row)}
                sx={{
                  "&:nth-of-type(odd)": { backgroundColor: "#FAFAFA" },
                  "& .MuiTableCell-root": { border: "none", py: 1 },
                  cursor: "pointer",
                }}
              >
                <TableCell>{index + 1}</TableCell>
                <TableCell>{row.item}</TableCell>
                <TableCell>{row.quantity}</TableCell>
                <TableCell>{row.description}</TableCell>
                <TableCell>{row.notes}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal */}
      <EditItemJobsModal
        open={open}
        onClose={handleClose}
        row={selectedRow}
        service={service}
      />
    </>
  );
}
