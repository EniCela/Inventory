import { Box, Typography } from "@mui/material";
import ServiceDataGrid from "./ServiceDataGrid";
import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchInput from "./SearchInput";
import EmptyState from "./EmptyState";
import type { InventoryItem } from "../types/JobsType";

interface DataGridPanelProps {
  selectedService: InventoryItem[];
}

export default function DataGridPanel({
  selectedService,
}: 
DataGridPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [cleared, setCleared] = useState(false);

  const filteredService = selectedService.filter(
    (item) =>
      item.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCleared(false);
  };

  const handleClear = () => {
    setSearchQuery("");
    setCleared(true);
  };

  useEffect(() => {
    setCleared(false);
  }, [selectedService]);

  const shouldShowTable = !cleared && filteredService.length > 0;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "500px",
        bgcolor: "white",
        mt: "2",
        borderRadius: 3,
        boxShadow: "0px 1px 4px 0px rgba(0, 0, 0, 0.161)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 1,
          px: 2,
          borderBottom: "1px solid #ddd",
          backgroundColor: "#F8F8FA",
          borderTopLeftRadius: 12,
        }}
      >
        <Typography variant="h6" fontWeight="SemiBold" fontSize={18}>
          Data Grid
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <SearchInput
            placeholder="Search a driver"
            onChange={handleSearchChange}
          />
          <IconButton size="small" onClick={handleClear}>
            <CloseIcon sx={{ color: "grey.600" }} />
          </IconButton>
        </Box>
      </Box>
      <Box sx={{ flexGrow: 1, overflow: "auto" }}>
        {/* {showTable && filteredService.length > 0 ? ( */}
        {!shouldShowTable ? (
          <EmptyState />
        ) : (
          <ServiceDataGrid service={filteredService} />
        )}
      </Box>
    </Box>
  );
}
