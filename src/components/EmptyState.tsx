import { Box, Typography } from "@mui/material";
import emptyBox from "../assets/photo/empty_box.png";

export default function EmptyState() {
  return (
    <Box
      width="100%"
      height="100%"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      bgcolor={"white"}
    >
      <img src={emptyBox} alt="Empty" width={"190px"} />
      <Typography variant="h6" mt={2}>
        No Service Selected
      </Typography>
      <Typography variant="body2">
        Please select a service on your left to proceed.
      </Typography>
    </Box>
  );
}
