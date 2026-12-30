export interface DashboardFinancialOverviewProps {
  cashBalance?: number;
  inventoryAssets?: number;
  isCashLoading: boolean;
  isAssetsLoading: boolean;
  isCashError: boolean;
  isAssetsError: boolean;
  onRetryCash: () => void;
  onRetryAssets: () => void;
}
