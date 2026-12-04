import { Stack } from "@mui/material";
import PageTitle from "@/components/page-title";
import ReportDate from "@/components/report-date";
import { DashboardHeaderProps } from "./DashboardHeader.types";

export default function DashboardHeader({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: DashboardHeaderProps) {
  return (
    <Stack spacing={{ xs: 1, sm: 3 }} sx={{ overflow: "visible" }}>
      <PageTitle
        title="Dashboard"
        subTitle="Ringkasan performa bisnis & kondisi operasional"
      />
      <ReportDate
        startDate={startDate}
        endDate={endDate}
        setStartDate={onStartDateChange}
        setEndDate={onEndDateChange}
      />
    </Stack>
  );
}
