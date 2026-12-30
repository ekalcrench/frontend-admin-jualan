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
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { paths } from "@/constants/path";
import { formatZeroDigitCurrency } from "@/utils/currency";
import { formatZeroDigitNumber } from "@/utils/number";
import { DashboardTopProductsProps } from "./DashboardTopProducts.types";
import { BoxFlex, BoxFlexSpaceBetween } from "@/styled/CustomBox";
import RetryAlert from "@/components/retry-alert";

export default function DashboardTopProducts({
  items,
  isLoading,
  isError,
  onRetry,
}: DashboardTopProductsProps) {
  const navigate = useNavigate();

  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ p: { xs: "16px !important", sm: "24px !important" } }}>
        <Stack spacing={2.5}>
          <BoxFlexSpaceBetween sx={{ alignItems: "flex-start" }}>
            <Box>
              <Typography variant="h6">Produk Terlaris</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                5 produk dengan penjualan tertinggi
              </Typography>
            </Box>

            <Button
              variant="text"
              size="small"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate(paths.products)}
              sx={{ minHeight: "32px", px: 1, flexShrink: 0 }}
            >
              Produk
            </Button>
          </BoxFlexSpaceBetween>

          {isLoading ? (
            <Stack spacing={1.5}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Stack
                  key={index}
                  direction="row"
                  spacing={2}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="rounded" width="55%" height={20} />
                  <Skeleton variant="rounded" width={88} height={20} />
                </Stack>
              ))}
            </Stack>
          ) : isError ? (
            <RetryAlert onRetry={onRetry} message="Gagal memuat data" />
          ) : !items.length ? (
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
              <StarOutlineRoundedIcon
                sx={{ fontSize: 32, color: "text.secondary" }}
              />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Belum ada produk terjual
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Produk terlaris akan tampil setelah ada transaksi pada periode
                ini.
              </Typography>
            </Stack>
          ) : (
            <Stack spacing={1.25} divider={<Divider />}>
              {items.map((product, index) => (
                <BoxFlexSpaceBetween
                  key={product.productId}
                  sx={{ gap: "16px" }}
                >
                  <BoxFlex sx={{ gap: "12px" }}>
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "6px",
                        backgroundColor:
                          index === 0 ? "primary.main" : "background.default",
                        color:
                          index === 0
                            ? "primary.contrastText"
                            : "text.secondary",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      {index + 1}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {product.productName}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary" }}
                      >
                        {formatZeroDigitNumber(product.totalQuantity)} terjual
                      </Typography>
                    </Box>
                  </BoxFlex>

                  <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formatZeroDigitCurrency(product.totalRevenue)}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "success.main", fontWeight: 500 }}
                    >
                      Laba {formatZeroDigitCurrency(product.totalGrossProfit)}
                    </Typography>
                  </Box>
                </BoxFlexSpaceBetween>
              ))}
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
