import { Box, Button, Grid, Skeleton, Stack, Typography } from "@mui/material";
import { BoxFlex } from "@/styled/CustomBox";
import { CardOverview } from "@/styled/CustomCard";
import {
  calculatePercentageDifference,
  formatPercentageDifference,
} from "@/utils/generalUtils";
import {
  CustomTrendingDownIcon,
  CustomTrendingUpIcon,
} from "@/styled/CustomIcon";
import RetryAlert from "@/components/retry-alert";
import { DashboardKpiSectionProps } from "./DashboardKpiSection.types";
import RefreshIcon from "@mui/icons-material/Refresh";
import useDashboardKpiSection from "./DashboardKpiSection.hooks";
import { KpiItem } from "./DashboardKpiSection.types";

export default function DashboardKpiSection(props: DashboardKpiSectionProps) {
  const { isOverviewError, onRetryOverview, startDate, endDate } = props;

  const { comparisonLabel, items } = useDashboardKpiSection(props);

  const renderLoadingItem = () => (
    <>
      <Skeleton variant="rounded" width={120} height={32} />
      <Skeleton
        variant="rounded"
        width={160}
        height={16}
        sx={{ marginTop: "4px" }}
      />
    </>
  );

  const renderErrorItem = (item: KpiItem) => (
    <Stack spacing={0.75} sx={{ alignItems: "flex-start" }}>
      <Typography variant="body2" sx={{ color: "error.main", fontWeight: 500 }}>
        Gagal memuat
      </Typography>
      <Button
        variant="text"
        size="small"
        onClick={item.onRetry}
        startIcon={<RefreshIcon />}
        sx={{ p: 0, minHeight: "auto" }}
      >
        Muat ulang
      </Button>
    </Stack>
  );

  const renderBodyItem = (item: KpiItem) => {
    const percentageDifference =
      item.currentValue === undefined || item.previousValue === undefined
        ? undefined
        : calculatePercentageDifference(item.currentValue, item.previousValue);

    const growthColor =
      percentageDifference === undefined
        ? "inherit"
        : percentageDifference > 0
          ? "success.main"
          : percentageDifference < 0
            ? "error.main"
            : "inherit";

    return (
      <>
        <Typography variant="h6" sx={{ overflowWrap: "anywhere" }}>
          {item.value}
        </Typography>

        {startDate && endDate && percentageDifference !== undefined && (
          <Typography
            sx={{
              marginTop: "4px",
              color: growthColor,
              fontSize: { xs: "12px", md: "14px" },
            }}
          >
            {percentageDifference > 0 ? (
              <CustomTrendingUpIcon
                sx={{ fontSize: { xs: "12px", md: "14px" } }}
              />
            ) : percentageDifference < 0 ? (
              <CustomTrendingDownIcon
                sx={{ fontSize: { xs: "12px", md: "14px" } }}
              />
            ) : null}
            {formatPercentageDifference(percentageDifference)}{" "}
            <Typography
              component="span"
              sx={{
                color: "text.secondary",
                fontSize: { xs: "12px", md: "14px" },
              }}
            >
              vs {comparisonLabel}
            </Typography>
          </Typography>
        )}
      </>
    );
  };

  return (
    <Stack spacing={1}>
      {isOverviewError && (
        <RetryAlert
          onRetry={onRetryOverview}
          message="Gagal memuat ringkasan performa penjualan"
        />
      )}

      <Grid container spacing={{ xs: 1.5, md: 2 }}>
        {items.map((item) => {
          return (
            <Grid key={item.key} size={{ xs: 6, md: 3 }}>
              <CardOverview sx={{ height: "100%" }}>
                <Box sx={{ height: "100%" }}>
                  <BoxFlex sx={{ marginBottom: "12px", gap: "8px" }}>
                    {item.icon}
                    <Typography sx={{ fontSize: { xs: "14px", md: "16px" } }}>
                      {item.label}
                    </Typography>
                  </BoxFlex>

                  {item.isLoading
                    ? renderLoadingItem()
                    : item.isError
                      ? renderErrorItem(item)
                      : renderBodyItem(item)}
                </Box>
              </CardOverview>
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
}
