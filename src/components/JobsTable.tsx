import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import AddIcon from "@mui/icons-material/Add";
import theme from "../styles/theme";
import { useState } from "react";
import CreateJobModal from "./modal/CreateJobModal";
import SearchInput from "./SearchInput";
import type { Jobsite } from "../types/JobsType";
import { useNavigate } from "react-router-dom";
import GlobalButton from "./button/GlobalButton";

interface JobsTableProps {
  jobsites: Jobsite[];
}

export default function JobsTable({ jobsites }: JobsTableProps) {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredJobsites = jobsites.filter((job) =>
    job.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRowClick = (index: number, jobId: string | number) => {
    setSelectedRow(index);
    navigate(`/jobs/${jobId}`);
  };

  return (
    <>
      <Paper
        sx={{
          borderRadius: "8px",
          boxShadow: "0px 1px 4px 0px #00000040",
          mb: "10px",
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          bgcolor="#f9f9f9"
          py={2}
          px={3}
          borderRadius="6px"
          marginBottom={2}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              fontStyle: "normal",
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            Title
          </Typography>
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Box
            display="flex"
            alignItems="center"
            bgcolor="white"
            py={2}
            px={3}
            borderRadius="6px"
          >
            <InfoIcon sx={{ color: "#2196f3", mr: 1 }} />
            <Typography variant="body2">
              Informative piece of text that can be used regarding this modal.
            </Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1} mr={3}>
            <SearchInput
              placeholder="Search"
              width={350}
              onChange={(val) => setSearchQuery(val)}
            />
            <GlobalButton
              onClick={() => setOpenModal(true)}
              sx={{
                backgroundColor: "#71CF48",
                width: "fit-content",
                height: "39px",
                px: 0,
                textTransform: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                mt: -0.3,
                borderRadius: "6px",
                overflow: "hidden",
                "&:hover": {
                  backgroundColor: "#68C142",
                },
              }}
            >
              <Box
                sx={{
                  px: 2.5,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                Create
              </Box>

              <Box
                sx={{
                  width: "1px",
                  backgroundColor: "#68C142",
                  alignSelf: "stretch",
                }}
              />
              <Box
                sx={{
                  px: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AddIcon fontSize="small" />
              </Box>
            </GlobalButton>
          </Box>
        </Box>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{ borderBottom: "none", py: 1, width: "50%" }}
                  align="center"
                >
                  <Typography fontWeight="bold">Jobsite Name</Typography>
                </TableCell>
                <TableCell
                  sx={{ borderBottom: "none", py: 1, width: "50%" }}
                  align="center"
                >
                  <Typography fontWeight="bold">Status</Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredJobsites.length > 0 ? (
                filteredJobsites.map((job, index) => (
                  <TableRow
                    key={job.id + index}
                    onClick={() => handleRowClick(index, job.id)}
                    sx={{
                      backgroundColor: index % 2 === 0 ? "white" : "#f9f9f9",
                      cursor: "pointer",
                      border:
                        selectedRow === index ? "2px solid #2196f3" : "none",
                    }}
                  >
                    <TableCell
                      sx={{ borderBottom: "none", py: 0.5, width: "50%" }}
                      align="center"
                    >
                      <Box
                        sx={{
                          display: "inline-block",
                          ml: 35,
                          width: "90%",
                          textAlign: "left",
                          color: "#1264A3",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {job.name}
                      </Box>
                    </TableCell>

                    <TableCell
                      sx={{ borderBottom: "none", py: 0.5, width: "50%" }}
                      align="center"
                    >
                      <Box
                        sx={{
                          display: "inline-block",
                          width: "120px",
                          textAlign: "center",
                          bgcolor:
                            job.status === "Completed"
                              ? theme.palette.completed.main
                              : job.status === "On Hold"
                              ? theme.palette.onhold.main
                              : theme.palette.onroad.main,
                          color: "white",
                          px: 2,
                          py: 0.5,
                          borderRadius: "6px",
                          fontWeight: 600,
                          fontSize: "0.875rem",
                        }}
                      >
                        {job.status}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} align="center">
                    No jobsites found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <CreateJobModal open={openModal} onClose={() => setOpenModal(false)} />
    </>
  );
}
