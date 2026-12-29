import { OrderRecentResponse } from "@/types/order";

export interface DashboardRecentOrdersProps {
  orders: OrderRecentResponse[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
