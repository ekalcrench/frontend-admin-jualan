export type DashboardDatePreset =
  | "TODAY"
  | "LAST_7_DAYS"
  | "LAST_30_DAYS"
  | "THIS_MONTH"
  | "CUSTOM";

export interface DateRangeValue {
  startDate: string;
  endDate: string;
}

export interface CustomDateFilterValues {
  startDate: string;
  endDate: string;
}
