import { getPreviousPeriodLabel } from "@/utils/dateTime";
import { formatZeroDigitCurrency } from "@/utils/currency";
import { formatZeroDigitNumber } from "@/utils/number";
import { DashboardKpiSectionProps, KpiItem } from "./DashboardKpiSection.types";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

export default function useDashboardKpiSection({
  overviewData,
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
          ? formatZeroDigitCurrency(overviewData.totalAmount ?? 0)
          : "—",
      icon: (
        <CurrencyExchangeIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalAmount,
      previousValue: overviewData?.prevTotalAmount,
    },
    {
      key: "grossProfit",
      label: "Keuntungan Kotor",
      value:
        overviewData !== undefined
          ? formatZeroDigitCurrency(overviewData.totalGrossProfit ?? 0)
          : "—",
      icon: (
        <MonetizationOnIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalGrossProfit,
      previousValue: overviewData?.prevTotalGrossProfit,
    },
    {
      key: "totalOrders",
      label: "Total Pesanan",
      value:
        overviewData !== undefined
          ? formatZeroDigitNumber(overviewData.totalOrder)
          : "—",
      icon: (
        <ReceiptLongIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalOrder,
      previousValue: overviewData?.prevTotalOrder,
    },
    {
      key: "itemsSold",
      label: "Produk Terjual",
      value:
        overviewData !== undefined
          ? formatZeroDigitNumber(overviewData.totalQuantity ?? 0)
          : "—",
      icon: (
        <Inventory2OutlinedIcon
          color="info"
          sx={{ fontSize: { xs: "16px", md: "20px" } }}
        />
      ),
      currentValue: overviewData?.totalQuantity,
      previousValue: overviewData?.prevTotalQuantity,
    },
  ];

  return {
    comparisonLabel,
    items,
  };
}
