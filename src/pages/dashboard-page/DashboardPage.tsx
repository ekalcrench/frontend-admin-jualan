import { Divider, Grid, Stack, Typography } from "@mui/material";
import useDashboardPage from "./DashboardPage.hooks";
import DashboardKpiSection from "./components/dashboard-kpi-section";
import DashboardSalesChart from "./components/dashboard-sales-chart";
import DashboardFinancialOverview from "./components/dashboard-financial-overview";
import DashboardInventoryAlerts from "./components/dashboard-inventory-alerts";
import DashboardTopProducts from "./components/dashboard-top-products";
import DashboardRecentOrders from "./components/dashboard-recent-orders";
import PageTitle from "@/components/page-title";
import ReportDate from "@/components/report-date";

export default function DashboardPage() {
  const {
    startDate,
    endDate,
    overviewQuery,
    salesTrendQuery,
    topProductsQuery,
    cashBalanceQuery,
    inventoryAssetsQuery,
    lowestStocksQuery,
    recentOrdersQuery,
    handleDateRangeChange,
  } = useDashboardPage();

  return (
    <Stack spacing={4} divider={<Divider />}>
      <PageTitle
        title="Dashboard"
        subTitle="Ringkasan performa bisnis & kondisi operasional"
      />

      <Stack spacing={2}>
        <Typography variant="h6">Performa Bisnis</Typography>

        <ReportDate
          startDate={startDate}
          endDate={endDate}
          setStartDate={(value) => handleDateRangeChange(value, endDate)}
          setEndDate={(value) => handleDateRangeChange(startDate, value)}
          setDateRange={handleDateRangeChange}
        />

        <DashboardKpiSection
          overviewData={overviewQuery.data}
          isOverviewLoading={overviewQuery.isLoading}
          isOverviewError={overviewQuery.isError}
          onRetryOverview={() => void overviewQuery.refetch()}
          startDate={startDate}
          endDate={endDate}
        />

        <DashboardSalesChart
          data={salesTrendQuery.data}
          isLoading={salesTrendQuery.isLoading}
          isError={salesTrendQuery.isError}
          onRetry={() => void salesTrendQuery.refetch()}
        />

        <DashboardTopProducts
          items={topProductsQuery.data ?? []}
          isLoading={topProductsQuery.isLoading}
          isError={topProductsQuery.isError}
          onRetry={() => void topProductsQuery.refetch()}
        />
      </Stack>

      <Stack spacing={2}>
        <Typography variant="h6">Kondisi Operasional</Typography>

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
              items={lowestStocksQuery.data ?? []}
              isLoading={lowestStocksQuery.isLoading}
              isError={lowestStocksQuery.isError}
              onRetry={() => void lowestStocksQuery.refetch()}
            />
          </Grid>
        </Grid>
      </Stack>

      <Stack spacing={2}>
        <Typography variant="h6">Aktivitas Terbaru</Typography>

        <DashboardRecentOrders
          orders={recentOrdersQuery.data ?? []}
          isLoading={recentOrdersQuery.isLoading}
          isError={recentOrdersQuery.isError}
          onRetry={() => void recentOrdersQuery.refetch()}
        />
      </Stack>
    </Stack>
  );
}
