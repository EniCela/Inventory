import { Button, type ButtonProps } from "@mui/material";

type GlobalButtonProps = ButtonProps & {
  children?: React.ReactNode;
};

export default function GlobalButton({
  children,
  sx,
  ...props
}: GlobalButtonProps) {
  return (
    <Button
      variant="contained"
      sx={{
        borderRadius: "7px",
        textTransform: "none",
        fontWeight: 600,
        width: "100%",
        ...sx, 
      }}
      {...props}
    >
      {children}
    </Button>
  );
}

