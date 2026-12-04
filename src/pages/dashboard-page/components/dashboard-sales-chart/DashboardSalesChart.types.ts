import { SalesTrendPoint, SalesTrendGroupBy } from "../../DashboardPage.types";

export interface DashboardSalesChartProps {
  data: SalesTrendPoint[];
  groupBy: SalesTrendGroupBy;
  onChangeGroupBy: (value: SalesTrendGroupBy) => void;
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
