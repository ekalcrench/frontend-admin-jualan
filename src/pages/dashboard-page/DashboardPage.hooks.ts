import { useMemo, useState } from "react";
import {
  useOrderOverviewQuery,
  useOrderPeriodOrdersQuery,
  useOrderRecent,
} from "@/services/orders/orders.query";
import { useCashTransactionBalanceQuery } from "@/services/cash-transactions/cashTransactions.query";
import { useInventoryItemAssetsQuery } from "@/services/inventory-items/inventoryItems.query";
import { useProductLowestStocksQuery } from "@/services/products/products.query";
import { SalesTrendGroupBy } from "./DashboardPage.types";
import {
  buildSalesTrendData,
  buildTopSellingProducts,
  getPreviousDateRange,
} from "./DashboardPage.utils";
import { useSearchParams } from "react-router-dom";

export default function useDashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const startDate = searchParams.get("startDate") || undefined;
  const endDate = searchParams.get("endDate") || undefined;
  const [groupBy, setGroupBy] = useState<SalesTrendGroupBy>("daily");

  const previousRange = useMemo(
    () => getPreviousDateRange(startDate, endDate),
    [startDate, endDate],
  );

  const handleDateRangeChange = (
    nextStartDate: string | undefined,
    nextEndDate: string | undefined,
  ) => {
    setSearchParams((previous) => {
      if (nextStartDate) previous.set("startDate", nextStartDate);
      else previous.delete("startDate");
      if (nextEndDate) previous.set("endDate", nextEndDate);
      else previous.delete("endDate");
      return previous;
    });
  };

  const overviewQuery = useOrderOverviewQuery({ startDate, endDate });
  const periodOrdersQuery = useOrderPeriodOrdersQuery({ startDate, endDate });
  const cashBalanceQuery = useCashTransactionBalanceQuery({});
  const inventoryAssetsQuery = useInventoryItemAssetsQuery();
  const lowestStocksQuery = useProductLowestStocksQuery();
  const recentOrdersQuery = useOrderRecent();

  const salesTrendData = useMemo(
    () =>
      buildSalesTrendData(
        periodOrdersQuery.data ?? [],
        groupBy,
        startDate,
        endDate,
      ),
    [periodOrdersQuery.data, groupBy, startDate, endDate],
  );

  const topProductsData = useMemo(
    () => buildTopSellingProducts(periodOrdersQuery.data ?? [], 5),
    [periodOrdersQuery.data],
  );

  return {
    startDate,
    endDate,
    groupBy,
    overviewQuery,
    periodOrdersQuery,
    salesTrendData,
    topProductsData,
    cashBalanceQuery,
    inventoryAssetsQuery,
    lowestStocksQuery,
    recentOrdersQuery,
    handleDateRangeChange,
    setGroupBy,
  };
}
