import { ProductLowestStock } from "@/types/product";

export interface DashboardInventoryAlertsProps {
  items?: ProductLowestStock[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
