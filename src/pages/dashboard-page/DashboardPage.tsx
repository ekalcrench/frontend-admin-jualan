import { Box, Grid, Stack } from "@mui/material";
import useDashboardPage from "./DashboardPage.hooks";
import DashboardHeader from "./components/dashboard-header";
import DashboardKpiSection from "./components/dashboard-kpi-section";
import DashboardSalesChart from "./components/dashboard-sales-chart";
import DashboardFinancialOverview from "./components/dashboard-financial-overview";
import DashboardInventoryAlerts from "./components/dashboard-inventory-alerts";
import DashboardTopProducts from "./components/dashboard-top-products";
import DashboardRecentOrders from "./components/dashboard-recent-orders";

export default function DashboardPage() {
  const {
    startDate,
    endDate,
    groupBy,
    setGroupBy,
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
  } = useDashboardPage();

  return (
    <Stack spacing={4}>
      <DashboardHeader
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={handleStartDateChange}
        onEndDateChange={handleEndDateChange}
      />

      <DashboardKpiSection
        overviewData={overviewQuery.data}
        totalOrders={totalOrdersQuery.data?.pagination?.total}
        prevTotalOrders={prevTotalOrdersQuery.data?.pagination?.total}
        isOverviewLoading={overviewQuery.isLoading}
        isTotalOrdersLoading={totalOrdersQuery.isLoading}
        isOverviewError={overviewQuery.isError}
        isTotalOrdersError={totalOrdersQuery.isError}
        onRetryOverview={() => void overviewQuery.refetch()}
        onRetryTotalOrders={() => void totalOrdersQuery.refetch()}
        startDate={startDate}
        endDate={endDate}
      />

      <DashboardSalesChart
        data={salesTrendData}
        groupBy={groupBy}
        onChangeGroupBy={setGroupBy}
        isLoading={periodOrdersQuery.isLoading}
        isError={periodOrdersQuery.isError}
        onRetry={() => void periodOrdersQuery.refetch()}
      />

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <DashboardFinancialOverview
            cashBalance={cashBalanceQuery.data?.balance}
            inventoryAssets={inventoryAssetsQuery.data?.totalAssets}
            isCashLoading={cashBalanceQuery.isLoading}
            isAssetsLoading={inventoryAssetsQuery.isLoading}
            isCashError={cashBalanceQuery.isError}
            isAssetsError={inventoryAssetsQuery.isError}
            onRetryCash={() => void cashBalanceQuery.refetch()}
            onRetryAssets={() => void inventoryAssetsQuery.refetch()}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <DashboardInventoryAlerts
            items={lowestStocksQuery.data}
            isLoading={lowestStocksQuery.isLoading}
            isError={lowestStocksQuery.isError}
            onRetry={() => void lowestStocksQuery.refetch()}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <DashboardTopProducts
            items={topProductsData}
            isLoading={periodOrdersQuery.isLoading}
            isError={periodOrdersQuery.isError}
            onRetry={() => void periodOrdersQuery.refetch()}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <DashboardRecentOrders
            orders={recentOrdersQuery.data?.items}
            isLoading={recentOrdersQuery.isLoading}
            isError={recentOrdersQuery.isError}
            onRetry={() => void recentOrdersQuery.refetch()}
          />
        </Grid>
      </Grid>
    </Stack>
  );
}
