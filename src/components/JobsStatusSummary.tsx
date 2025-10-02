import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import GlobalButton from "./button/GlobalButton";
import theme from "../styles/theme";
import { Box } from "@mui/material";
import type { StatusSummaryProps } from "../types/StatusSummaryProps";

export default function StatusSummary({
  onRoad,
  completed,
  onHold,
}: StatusSummaryProps) {
  const stats = [
    { label: "On Road", value: onRoad, color: theme.palette.onroad.main },
    {
      label: "Completed",
      value: completed,
      color: theme.palette.completed.main,
    },
    { label: "On Hold", value: onHold, color: theme.palette.onhold.main },
  ];

  return (
    <Box
      sx={{
        mb: 1,
        backgroundColor: "white",
        borderRadius: "10px",
        p: 1,
        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Grid container spacing={1}>
        {stats.map((s, i) => (
          <Grid key={i} size={4}>
            <GlobalButton
              sx={{
                backgroundColor: s.color,
                color: "white",
                width: "100%",
                height: "70px",
              }}
            >
              <Typography variant="h5" align="center">
                {s.value} {s.label}
              </Typography>
            </GlobalButton>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
