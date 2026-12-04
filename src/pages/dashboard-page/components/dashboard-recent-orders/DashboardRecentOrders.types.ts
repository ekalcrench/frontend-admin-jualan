import { OrderRecentItems } from "@/types/order";

export interface DashboardRecentOrdersProps {
  orders?: OrderRecentItems[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
