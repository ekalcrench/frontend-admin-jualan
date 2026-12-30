import { Alert, Button } from "@mui/material";
import { RetryAlertProps } from "./RetryAlert.types";
import RefreshIcon from "@mui/icons-material/Refresh";

export default function RetryAlert({ message, onRetry }: RetryAlertProps) {
  return (
    <Alert
      severity="error"
      action={
        <Button
          color="primary"
          size="small"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
          variant="outlined"
        >
          Coba Lagi
        </Button>
      }
      sx={{ borderRadius: "12px", alignItems: "center" }}
    >
      {message || "Gagal memuat"}
    </Alert>
  );
}
