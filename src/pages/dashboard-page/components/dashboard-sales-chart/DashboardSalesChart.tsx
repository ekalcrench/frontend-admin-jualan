import {
  Box,
  Card,
  CardContent,
  Skeleton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import dayjs from "dayjs";
import "dayjs/locale/id";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  formatCompactCurrency,
  formatDashboardCurrency,
} from "../../DashboardPage.utils";
import type {
  CustomTooltipProps,
  DashboardSalesChartProps,
} from "./DashboardSalesChart.types";
import type { SalesTrendType } from "@/types/order";
import {
  BoxFlex,
  BoxFlexCenter,
  BoxFlexSpaceBetween,
} from "@/styled/CustomBox";
import RetryAlert from "@/components/retry-alert";

function formatSalesTrendLabel(date: string, type: SalesTrendType): string {
  const value = dayjs(date).locale("id");
  if (!value.isValid()) return date;

  switch (type) {
    case "HOUR":
      return value.format("HH:mm");
    case "DAY":
      return value.format("DD MMM");
    case "MONTH":
      return value.format("MMM YYYY");
    case "YEAR":
      return value.format("YYYY");
  }
}

function SalesChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  const orderedPayload = [...payload].sort(
    (a, b) =>
      Number(a.name !== "Total Omzet") - Number(b.name !== "Total Omzet"),
  );

  return (
    <Card variant="outlined" sx={{ p: "12px 16px" }}>
      <Typography
        variant="caption"
        sx={{ fontWeight: 600, display: "block", mb: 0.75 }}
      >
        {label}
      </Typography>
      <Stack spacing={0.5}>
        {orderedPayload.map((entry) => (
          <BoxFlexSpaceBetween key={entry.dataKey} sx={{ gap: "12px" }}>
            <BoxFlex sx={{ gap: "4px" }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: entry.color,
                }}
              />
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {entry.name}
              </Typography>
            </BoxFlex>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              {formatDashboardCurrency(Number(entry.value ?? 0))}
            </Typography>
          </BoxFlexSpaceBetween>
        ))}
      </Stack>
    </Card>
  );
}

export default function DashboardSalesChart({
  data,
  isLoading,
  isError,
  onRetry,
}: DashboardSalesChartProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const chartData =
    data?.items.map((item) => ({
      ...item,
      label: formatSalesTrendLabel(item.date, data.type),
    })) ?? [];
  const hasAnySales = chartData.some(
    (point) => point.revenue !== 0 || point.grossProfit !== 0,
  );

  return (
    <Card variant="outlined">
      <CardContent sx={{ p: { xs: "16px !important", sm: "20px !important" } }}>
        <Stack spacing={2.5}>
          <Typography variant="h6">Grafik Penjualan</Typography>

          {isLoading ? (
            <Skeleton variant="rounded" width="100%" height={280} />
          ) : isError ? (
            <RetryAlert
              onRetry={onRetry}
              message="Gagal memuat data grafik tren penjualan"
            />
          ) : !chartData.length || !hasAnySales ? (
            <BoxFlexCenter
              sx={{
                flexDirection: "column",
                gap: "16px",
                height: 260,
                borderRadius: "12px",
                backgroundColor: "background.default",
                px: 2,
                textAlign: "center",
              }}
            >
              <ShowChartIcon color="info" fontSize="large" />
              <Typography>Belum ada data penjualan pada periode ini</Typography>
            </BoxFlexCenter>
          ) : (
            <Box
              sx={{ width: "100%", height: { xs: 240, sm: 320 }, minWidth: 0 }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 16, right: 24, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke={theme.palette.border.main}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{
                      fontSize: isMobile ? "12px" : "14px",
                      fill: theme.palette.text.secondary,
                    }}
                    tickLine={false}
                    axisLine={{ stroke: theme.palette.border.main }}
                    minTickGap={24}
                  />
                  <YAxis
                    tickFormatter={formatCompactCurrency}
                    tick={{
                      fontSize: isMobile ? "12px" : "14px",
                      fill: theme.palette.text.secondary,
                    }}
                    tickLine={false}
                    axisLine={{ stroke: theme.palette.border.main }}
                    width="auto"
                  />
                  <Tooltip content={<SalesChartTooltip />} />
                  <Legend
                    wrapperStyle={{ paddingTop: isMobile ? "8px" : "16px" }}
                    labelStyle={{
                      fontSize: isMobile ? "12px" : "14px",
                      marginRight: "8px",
                    }}
                    itemSorter={(item) => (item.dataKey === "revenue" ? 0 : 1)}
                  />
                  <Line
                    type="monotone"
                    dataKey="grossProfit"
                    name="Keuntungan Kotor"
                    stroke={theme.palette.secondary.main}
                    strokeWidth={2.5}
                    dot={{ r: 3, strokeWidth: 2 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    name="Total Omzet"
                    stroke={theme.palette.primary.main}
                    strokeWidth={2.5}
                    dot={{ r: 3, strokeWidth: 2 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
