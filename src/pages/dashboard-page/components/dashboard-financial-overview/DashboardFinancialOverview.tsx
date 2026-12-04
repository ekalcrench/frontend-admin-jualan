import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import WarehouseOutlinedIcon from "@mui/icons-material/WarehouseOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { paths } from "@/constants/path";
import { formatDashboardCurrency } from "../../DashboardPage.utils";
import { DashboardFinancialOverviewProps } from "./DashboardFinancialOverview.types";
import { BoxFlex, BoxFlexSpaceBetween } from "@/styled/CustomBox";

export default function DashboardFinancialOverview({
  cashBalance,
  inventoryAssets,
  isCashLoading,
  isAssetsLoading,
  isCashError,
  isAssetsError,
  onRetryCash,
  onRetryAssets,
}: DashboardFinancialOverviewProps) {
  const navigate = useNavigate();

  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ p: { xs: "16px !important", sm: "24px !important" } }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h6">Ringkasan Keuangan</Typography>

            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Saldo kas dan nilai aset barang
            </Typography>
          </Box>

          <Stack spacing={2} divider={<Divider />}>
            {/* Cash Balance */}
            <Box>
              <BoxFlexSpaceBetween sx={{ alignItems: "flex-start" }}>
                <BoxFlex sx={{ marginBottom: "12px", gap: "8px" }}>
                  <AccountBalanceIcon color="primary" fontSize="small" />
                  <Typography>Saldo Kas</Typography>
                </BoxFlex>

                <Button
                  variant="text"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate(paths.cashFlows)}
                  sx={{ minHeight: "32px", px: 1, flexShrink: 0 }}
                >
                  Arus Kas
                </Button>
              </BoxFlexSpaceBetween>

              {isCashLoading ? (
                <Skeleton variant="rounded" width={180} height={32} />
              ) : isCashError ? (
                <BoxFlex sx={{ gap: "8px" }}>
                  <Typography variant="body2" sx={{ color: "error.main" }}>
                    Gagal memuat saldo kas
                  </Typography>
                  <Button
                    variant="text"
                    size="small"
                    onClick={onRetryCash}
                    sx={{ minHeight: "auto", p: 0 }}
                  >
                    Coba lagi
                  </Button>
                </BoxFlex>
              ) : (
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "16px", sm: "20px" },
                  }}
                >
                  {cashBalance !== undefined
                    ? formatDashboardCurrency(cashBalance)
                    : "—"}
                </Typography>
              )}
            </Box>

            {/* Inventory Assets */}
            <Box>
              <BoxFlexSpaceBetween sx={{ alignItems: "flex-start" }}>
                <BoxFlex sx={{ marginBottom: "12px", gap: "8px" }}>
                  <WarehouseOutlinedIcon color="primary" fontSize="small" />
                  <Typography>Nilai Aset Barang</Typography>
                </BoxFlex>

                <Button
                  variant="text"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate(paths.inventoryItems)}
                  sx={{ minHeight: "32px", px: 1, flexShrink: 0 }}
                >
                  Inventaris
                </Button>
              </BoxFlexSpaceBetween>

              {isAssetsLoading ? (
                <Skeleton variant="rounded" width={180} height={32} />
              ) : isAssetsError ? (
                <BoxFlex sx={{ gap: "8px" }}>
                  <Typography variant="body2" sx={{ color: "error.main" }}>
                    Gagal memuat nilai aset barang
                  </Typography>
                  <Button
                    variant="text"
                    size="small"
                    onClick={onRetryAssets}
                    sx={{ minHeight: "auto", p: 0 }}
                  >
                    Coba lagi
                  </Button>
                </BoxFlex>
              ) : (
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: "16px", sm: "20px" },
                  }}
                >
                  {inventoryAssets !== undefined
                    ? formatDashboardCurrency(inventoryAssets)
                    : "—"}
                </Typography>
              )}
            </Box>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
