import { OrderOverviewResponse } from "@/types/order";
import { ReactNode } from "react";

export interface DashboardKpiSectionProps {
  overviewData?: OrderOverviewResponse;
  isOverviewLoading: boolean;
  isOverviewError: boolean;
  onRetryOverview: () => void;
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
}
