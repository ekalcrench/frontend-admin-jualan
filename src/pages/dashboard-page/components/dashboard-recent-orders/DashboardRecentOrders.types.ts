import { OrderResponse } from "@/types/order";

export interface DashboardRecentOrdersProps {
  orders?: OrderResponse[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
