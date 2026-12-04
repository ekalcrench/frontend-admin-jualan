import { useEffect, useMemo, useState } from "react";
import { defaultParameter } from "@/constants/table";
import {
  useOrderOverviewQuery,
  useOrderPeriodOrdersQuery,
  useOrderQuery,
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
  const totalOrdersQuery = useOrderQuery({
    page: 1,
    size: 1,
    sortBy: defaultParameter.sortBy,
    startDate,
    endDate,
    status: "PAID",
  });
  const prevTotalOrdersQuery = useOrderQuery(
    {
      page: 1,
      size: 1,
      sortBy: defaultParameter.sortBy,
      startDate: previousRange?.startDate,
      endDate: previousRange?.endDate,
      status: "PAID",
    },
    Boolean(previousRange?.startDate && previousRange?.endDate),
  );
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

  useEffect(() => {
    console.log(">>> recentOrdersQuery");
  }, [recentOrdersQuery]);

  return {
    startDate,
    endDate,
    groupBy,
    setGroupBy,
    handleDateRangeChange,
    overviewQuery,
    totalOrdersQuery,
    prevTotalOrdersQuery,
    periodOrdersQuery,
    salesTrendData,
    topProductsData,
    cashBalanceQuery,
    inventoryAssetsQuery,
    lowestStocksQuery,
    recentOrdersQuery,
  };
}
