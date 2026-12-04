export type DashboardDatePreset =
  | "TODAY"
  | "LAST_7_DAYS"
  | "LAST_30_DAYS"
  | "THIS_MONTH"
  | "CUSTOM";

export type SalesTrendGroupBy = "daily" | "weekly" | "monthly";

export interface DateRangeValue {
  startDate: string;
  endDate: string;
}

export interface CustomDateFilterValues {
  startDate: string;
  endDate: string;
}

export interface SalesTrendPoint {
  bucketKey: string;
  label: string;
  revenue: number;
  grossProfit: number;
}

export interface TopSellingProduct {
  productId: string;
  productName: string;
  quantitySold: number;
  revenue: number;
  grossProfit: number;
}

