export interface DashboardHeaderProps {
  startDate: string | undefined;
  endDate: string | undefined;
  onDateRangeChange: (
    startDate: string | undefined,
    endDate: string | undefined,
  ) => void;
}
