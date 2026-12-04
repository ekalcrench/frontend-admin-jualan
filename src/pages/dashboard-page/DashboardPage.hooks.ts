import { useEffect, useMemo, useState } from "react";
import { defaultParameter } from "@/constants/table";
import {
  useOrderOverviewQuery,
  useOrderPeriodOrdersQuery,
  useOrderQuery,
} from "@/services/orders/orders.query";
import { useCashTransactionBalanceQuery } from "@/services/cash-transactions/cashTransactions.query";
import { useInventoryItemAssetsQuery } from "@/services/inventory-items/inventoryItems.query";
import { useProductLowestStocksQuery } from "@/services/products/products.query";
import { DashboardDatePreset, SalesTrendGroupBy } from "./DashboardPage.types";
import {
  buildSalesTrendData,
  buildTopSellingProducts,
  getPresetDateRange,
  getPreviousDateRange,
} from "./DashboardPage.utils";

export default function useDashboardPage() {
  const [datePreset, setDatePreset] =
    useState<DashboardDatePreset>("LAST_7_DAYS");
  const initialRange = useMemo(() => getPresetDateRange("LAST_7_DAYS"), []);
  const [startDate, setStartDate] = useState<string | undefined>(
    initialRange.startDate,
  );
  const [endDate, setEndDate] = useState<string | undefined>(
    initialRange.endDate,
  );
  const [groupBy, setGroupBy] = useState<SalesTrendGroupBy>("daily");

  const previousRange = useMemo(
    () => getPreviousDateRange(startDate, endDate),
    [startDate, endDate],
  );

  const handleSelectPreset = (
    preset: Exclude<DashboardDatePreset, "CUSTOM">,
  ) => {
    const range = getPresetDateRange(preset);
    setDatePreset(preset);
    setStartDate(range.startDate);
    setEndDate(range.endDate);

    if (preset === "TODAY" || preset === "LAST_7_DAYS") {
      setGroupBy("daily");
    }
  };

  const handleApplyCustomRange = (customStart: string, customEnd: string) => {
    setDatePreset("CUSTOM");
    setStartDate(customStart);
    setEndDate(customEnd);
  };

  const handleStartDateChange = (value: string | undefined) => {
    setDatePreset("CUSTOM");
    setStartDate(value);
  };

  const handleEndDateChange = (value: string | undefined) => {
    setDatePreset("CUSTOM");
    setEndDate(value);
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
  const recentOrdersQuery = useOrderQuery({
    page: 1,
    size: 5,
    sortBy: defaultParameter.sortBy,
  });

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
    console.log(">>> salesTrendData", salesTrendData);
  }, [salesTrendData]);

  useEffect(() => {
    console.log(">>> topProductsData", topProductsData);
  }, [topProductsData]);

  return {
    datePreset,
    startDate,
    endDate,
    groupBy,
    setGroupBy,
    handleSelectPreset,
    handleApplyCustomRange,
    handleStartDateChange,
    handleEndDateChange,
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
