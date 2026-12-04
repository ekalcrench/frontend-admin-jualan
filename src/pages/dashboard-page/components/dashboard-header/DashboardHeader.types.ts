export interface DashboardHeaderProps {
  startDate: string | undefined;
  endDate: string | undefined;
  onStartDateChange: (value: string | undefined) => void;
  onEndDateChange: (value: string | undefined) => void;
}
