import { OrderOverviewResponse } from "@/types/order";
import { ReactNode } from "react";

export interface DashboardKpiSectionProps {
  overviewData?: OrderOverviewResponse;
  totalOrders?: number;
  prevTotalOrders?: number;
  isOverviewLoading: boolean;
  isTotalOrdersLoading: boolean;
  isOverviewError: boolean;
  isTotalOrdersError: boolean;
  onRetryOverview: () => void;
  onRetryTotalOrders: () => void;
  startDate: string | undefined;
  endDate: string | undefined;
}

export interface KpiItem {
  key: string;
  label: string;
  value: string;
  icon: ReactNode;
  currentValue?: number;
  previousValue?: number;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
