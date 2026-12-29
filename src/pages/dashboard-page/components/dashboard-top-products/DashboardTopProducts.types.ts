import { OrderTopProductsResponse } from "@/types/order";

export interface DashboardTopProductsProps {
  items: OrderTopProductsResponse[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
