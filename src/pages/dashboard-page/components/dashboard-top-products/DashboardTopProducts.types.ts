import { TopSellingProduct } from "../../DashboardPage.types";

export interface DashboardTopProductsProps {
  items: TopSellingProduct[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
