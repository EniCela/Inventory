import { Box } from "@mui/material";
import Sidebar from "../components/Sidebar";
import DataGridPanel from "../components/DataGridPanel";
import { useState } from "react";
import { useJobsiteStore } from "../store/GlobalStore";
import { useParams } from "react-router-dom";

export default function JobsCategoryItem() {
  const { id } = useParams<{ id: string }>();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const jobsites = useJobsiteStore((state) => state.jobsites);
  const selectedJobsite = jobsites.find((job) => job.id.toString() === id);
  const inventory = selectedJobsite?.inventory || [];
  const allInventory = jobsites.flatMap((job) => job.inventory || []);

  const filteredData =
    selectedCategories.length === 0
      ? inventory
      : allInventory.filter((item) =>
          item.category?.some((cat: string) => selectedCategories.includes(cat))
        );
        
  return (
    <Box sx={{ display: "flex" }}>
      <Box sx={{ width: "25%" }}>
        <Sidebar
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
        />
      </Box>
      <Box sx={{ flexGrow: 1, pt: "9px", pr: 1 }}>
        <DataGridPanel selectedService={filteredData} />{" "}
      </Box>
    </Box>
  );
}
