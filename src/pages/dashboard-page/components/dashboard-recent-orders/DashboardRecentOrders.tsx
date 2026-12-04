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
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { paths } from "@/constants/path";
import { orderStatusColorMapping, orderStatusLabels } from "@/constants/order";
import { formatLocalDate } from "@/utils/dateTime";
import { formatDashboardCurrency } from "../../DashboardPage.utils";
import { BoxFlex, BoxFlexSpaceBetween } from "@/styled/CustomBox";
import RetryAlert from "@/components/retry-alert";
import { DashboardRecentOrdersProps } from "./DashboardRecentOrders.types";

export default function DashboardRecentOrders({
  orders,
  isLoading,
  isError,
  onRetry,
}: DashboardRecentOrdersProps) {
  const navigate = useNavigate();
  const visibleOrders = (orders ?? []).slice(0, 5);

  const renderLoading = () => (
    <Stack spacing={1.25} divider={<Divider />}>
      {Array.from({ length: 5 }).map((_, index) => (
        <BoxFlexSpaceBetween
          key={index}
          sx={{
            alignItems: "flex-start",
            gap: "16px",
          }}
        >
          <Box>
            <Skeleton variant="text" width={124} sx={{ fontSize: "14px" }} />
            <Skeleton variant="text" width={80} sx={{ fontSize: "14px" }} />
            <Skeleton variant="text" width={106} sx={{ fontSize: "12px" }} />
          </Box>

          <BoxFlex
            sx={{
              flexShrink: 0,
              gap: "8px",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <Skeleton variant="rounded" width={64} height={24} />
            <Skeleton variant="rounded" width={80} height={20} />
          </BoxFlex>
        </BoxFlexSpaceBetween>
      ))}
    </Stack>
  );

  const renderEmptyOrder = () => (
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
      <ReceiptLongOutlinedIcon sx={{ fontSize: 32, color: "text.secondary" }} />
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        Belum ada pesanan masuk
      </Typography>
      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        Transaksi terbaru akan muncul secara otomatis di sini.
      </Typography>
    </Stack>
  );

  const renderRecentOrders = () => (
    <Stack spacing={1.25} divider={<Divider />}>
      {visibleOrders.map((order) => (
        <BoxFlexSpaceBetween
          key={order.id}
          sx={{
            alignItems: "flex-start",
            gap: "16px",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              #{order.orderNumber}
            </Typography>
            {order.customerName && (
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {order.customerName}
              </Typography>
            )}
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {formatLocalDate(order.createdAt)}
            </Typography>
          </Box>

          <BoxFlex
            sx={{
              flexShrink: 0,
              gap: "8px",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <Chip
              size="small"
              label={orderStatusLabels[order.status]}
              color={orderStatusColorMapping[order.status]}
              sx={{ fontWeight: 500 }}
            />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {formatDashboardCurrency(Number(order.totalAmount ?? 0))}
            </Typography>
          </BoxFlex>
        </BoxFlexSpaceBetween>
      ))}
    </Stack>
  );

  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent sx={{ p: { xs: "16px !important", sm: "24px !important" } }}>
        <Stack spacing={2.5}>
          <BoxFlexSpaceBetween sx={{ alignItems: "flex-start" }}>
            <Box>
              <Typography variant="h6">Pesanan Terbaru</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                5 transaksi penjualan terakhir
              </Typography>
            </Box>

            <Button
              variant="text"
              size="small"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate(paths.sales)}
              sx={{ minHeight: "32px", px: 1, flexShrink: 0 }}
            >
              Lihat Semua
            </Button>
          </BoxFlexSpaceBetween>

          {isLoading ? (
            renderLoading()
          ) : isError ? (
            <RetryAlert
              onRetry={onRetry}
              message="Gagal memuat daftar pesanan terbaru"
            />
          ) : !visibleOrders.length ? (
            renderEmptyOrder()
          ) : (
            renderRecentOrders()
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
