import { getPreviousPeriodLabel } from "@/utils/dateTime";
import {
  formatDashboardCurrency,
  formatDashboardNumber,
} from "../../DashboardPage.utils";
import { DashboardKpiSectionProps, KpiItem } from "./DashboardKpiSection.types";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

export default function useDashboardKpiSection({
  overviewData,
  totalOrders,
  prevTotalOrders,
  isOverviewLoading,
  isTotalOrdersLoading,
  isOverviewError,
  isTotalOrdersError,
  onRetryOverview,
  onRetryTotalOrders,
  startDate,
  endDate,
}: DashboardKpiSectionProps) {
  const comparisonLabel = getPreviousPeriodLabel(
    startDate ?? "",
    endDate ?? "",
  );

  const items: KpiItem[] = [
    {
      key: "revenue",
      label: "Total Omzet",
      value:
        overviewData !== undefined
          ? formatDashboardCurrency(overviewData.totalAmount ?? 0)
          : "—",
      icon: (
        <CurrencyExchangeIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalAmount,
      previousValue: overviewData?.prevTotalAmount,
      isLoading: isOverviewLoading,
      isError: isOverviewError,
      onRetry: onRetryOverview,
    },
    {
      key: "grossProfit",
      label: "Keuntungan Kotor",
      value:
        overviewData !== undefined
          ? formatDashboardCurrency(overviewData.totalGrossProfit ?? 0)
          : "—",
      icon: (
        <MonetizationOnIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalGrossProfit,
      previousValue: overviewData?.prevTotalGrossProfit,
      isLoading: isOverviewLoading,
      isError: isOverviewError,
      onRetry: onRetryOverview,
    },
    {
      key: "totalOrders",
      label: "Total Pesanan",
      value:
        totalOrders !== undefined ? formatDashboardNumber(totalOrders) : "—",
      icon: (
        <ReceiptLongIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: totalOrders,
      previousValue: prevTotalOrders,
      isLoading: isTotalOrdersLoading,
      isError: isTotalOrdersError,
      onRetry: onRetryTotalOrders,
    },
    {
      key: "itemsSold",
      label: "Produk Terjual",
      value:
        overviewData !== undefined
          ? formatDashboardNumber(overviewData.totalQuantity ?? 0)
          : "—",
      icon: (
        <Inventory2OutlinedIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalQuantity,
      previousValue: overviewData?.prevTotalQuantity,
      isLoading: isOverviewLoading,
      isError: isOverviewError,
      onRetry: onRetryOverview,
    },
  ];

  return {
    comparisonLabel,
    items,
  };
}
