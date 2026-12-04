import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { paths } from "@/constants/path";
import { formatDashboardNumber } from "../../DashboardPage.utils";
import RetryAlert from "@/components/retry-alert/RetryAlert";
import { DashboardInventoryAlertsProps } from "./DashboardInventoryAlerts.types";
import { BoxFlex, BoxFlexSpaceBetween } from "@/styled/CustomBox";

export default function DashboardInventoryAlerts({
  items,
  isLoading,
  isError,
  onRetry,
}: DashboardInventoryAlertsProps) {
  const navigate = useNavigate();
  const visibleItems = (items ?? []).slice(0, 5);

  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ p: { xs: "16px !important", sm: "24px !important" } }}>
        <Stack spacing={2.5}>
          <BoxFlexSpaceBetween sx={{ alignItems: "flex-start" }}>
            <Box>
              <BoxFlex sx={{ gap: "8px" }}>
                <WarningAmberRoundedIcon color="warning" />
                <Typography variant="h6">Stok Menipis</Typography>
              </BoxFlex>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                5 produk dengan stok paling sedikit
              </Typography>
            </Box>
            <Button
              variant="text"
              size="small"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate(paths.products)}
              sx={{ minHeight: "32px", px: 1, flexShrink: 0 }}
            >
              Kelola
            </Button>
          </BoxFlexSpaceBetween>

          {isLoading ? (
            <Stack spacing={1.5}>
              {Array.from({ length: 4 }).map((_, index) => (
                <Stack
                  key={index}
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="rounded" width="55%" height={20} />
                  <Skeleton variant="rounded" width={64} height={24} />
                </Stack>
              ))}
            </Stack>
          ) : isError ? (
            <RetryAlert
              onRetry={onRetry}
              message="Gagal memuat daftar stok produk"
            />
          ) : !visibleItems.length ? (
            <Stack
              spacing={1}
              sx={{
                alignItems: "center",
                justifyContent: "center",
                py: 4,
                px: 2,
                borderRadius: "12px",
                backgroundColor: "background.default",
                textAlign: "center",
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 32, color: "success.main" }} />
              <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>
                Semua stok produk aman
              </Typography>
            </Stack>
          ) : (
            <Stack spacing={1.25} divider={<Divider />}>
              {visibleItems.map((item, index) => {
                const isOutOfStock = item.stock <= 0;

                return (
                  <BoxFlexSpaceBetween
                    key={`${item.name}-${index}`}
                    sx={{ gap: "20px" }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        minWidth: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.name || "-"}
                    </Typography>

                    <Chip
                      size="small"
                      label={
                        isOutOfStock
                          ? `Habis (${formatDashboardNumber(item.stock)})`
                          : `Sisa ${formatDashboardNumber(item.stock)}`
                      }
                      color={isOutOfStock ? "error" : "warning"}
                      variant={isOutOfStock ? "filled" : "outlined"}
                      sx={{ fontWeight: 600, flexShrink: 0 }}
                    />
                  </BoxFlexSpaceBetween>
                );
              })}
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
