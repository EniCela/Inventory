"use client";
import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import StatusSummary from "../components/JobsStatusSummary";
import JobsTable from "../components/JobsTable";
import type { Jobsite } from "../types/JobsType";
import { getApi } from "../services/getApi";
import { useJobsiteStore } from "../store/GlobalStore";

export default function JobStatusDashboard() {
  const { jobsites, setAll } = useJobsiteStore();
  const [summary, setSummary] = useState({
    onRoad: 0,
    inProgress: 0,
    completed: 0,
    onHold: 0,
  });

  useEffect(() => {
    const fetchJobsites = async () => {
      try {
        const data = await getApi<Jobsite[]>("/jobsites");
        console.log("Fetched jobsites:", data);
        setAll(data);
        const stats = {
          onRoad: 0,
          inProgress: 0,
          completed: 0,
          onHold: 0,
        };

        data.forEach((job) => {
          switch (job.status) {
            case "On Road":
              stats.onRoad += 1;
              break;
            case "In Progress":
              stats.inProgress += 1;
              break;
            case "Completed":
              stats.completed += 1;
              break;
            case "On Hold":
              stats.onHold += 1;
              break;
          }
        });

        setSummary(stats);
        console.log("Job status summary:", stats);
      } catch (error) {
        console.error("Error fetching jobsites:", error);
      }
    };

    fetchJobsites();
  }, []);

  return (
    <Box p="10px">
      <StatusSummary
        onRoad={summary.onRoad}
        // inProgress={summary.inProgress}
        completed={summary.completed}
        onHold={summary.onHold}
      />
      <JobsTable jobsites={jobsites} />
    </Box>
  );
}
