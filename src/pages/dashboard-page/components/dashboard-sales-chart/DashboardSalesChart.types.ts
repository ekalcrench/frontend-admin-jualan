import type { OrderSalesTrendResponse } from "@/types/order";

export interface DashboardSalesChartProps {
  data?: OrderSalesTrendResponse;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

export interface ChartTooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
}

export interface CustomTooltipProps {
  active?: boolean;
  payload?: ChartTooltipPayloadItem[];
  label?: string;
}
