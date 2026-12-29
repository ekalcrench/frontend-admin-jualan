import dayjs from "dayjs";
import "dayjs/locale/id";
import isoWeek from "dayjs/plugin/isoWeek";
import { OrderResponse } from "@/types/order";
import {
  DashboardDatePreset,
  DateRangeValue,
  TopSellingProduct,
} from "./DashboardPage.types";

dayjs.extend(isoWeek);
dayjs.locale("id");

export const dashboardCurrencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const dashboardNumberFormatter = new Intl.NumberFormat("id-ID");

export function formatDashboardCurrency(value: number): string {
  return dashboardCurrencyFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatCompactCurrency(value: number): string {
  if (!Number.isFinite(value)) return "Rp0";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(1).replace(/\.0$/, "")}jt`;
  }
  if (abs >= 1_000) {
    return `${sign}${(abs / 1_000).toFixed(0)}rb`;
  }
  return `${sign}${abs}`;
}

export function formatDashboardNumber(value: number): string {
  return dashboardNumberFormatter.format(Number.isFinite(value) ? value : 0);
}

export function getPresetDateRange(
  preset: Exclude<DashboardDatePreset, "CUSTOM">,
): DateRangeValue {
  const now = dayjs();

  switch (preset) {
    case "TODAY":
      return {
        startDate: now.startOf("day").toISOString(),
        endDate: now.endOf("day").toISOString(),
      };
    case "LAST_7_DAYS":
      return {
        startDate: now.subtract(6, "day").startOf("day").toISOString(),
        endDate: now.endOf("day").toISOString(),
      };
    case "LAST_30_DAYS":
      return {
        startDate: now.subtract(29, "day").startOf("day").toISOString(),
        endDate: now.endOf("day").toISOString(),
      };
    case "THIS_MONTH":
      return {
        startDate: now.startOf("month").toISOString(),
        endDate: now.endOf("day").toISOString(),
      };
  }
}

export function buildTopSellingProducts(
  orders: OrderResponse[],
  limit = 5,
): TopSellingProduct[] {
  const productMap = new Map<string, TopSellingProduct>();

  for (const order of orders) {
    for (const item of order.orderItems ?? []) {
      const productId = item.product?.id;
      const productName = item.product?.name ?? "Produk";
      if (!productId) continue;

      const quantity = Number(item.quantity ?? 0);
      const revenue = Number(item.subtotal ?? 0);
      const grossProfit = revenue - Number(item.unitCost ?? 0) * quantity;

      const existing = productMap.get(productId) ?? {
        productId,
        productName,
        quantitySold: 0,
        grossProfit: 0,
        revenue: 0,
      };

      existing.quantitySold += quantity;
      existing.revenue += revenue;
      existing.grossProfit += grossProfit;
      productMap.set(productId, existing);
    }
  }

  return Array.from(productMap.values())
    .sort((a, b) => {
      if (b.quantitySold !== a.quantitySold) {
        return b.quantitySold - a.quantitySold;
      }
      return b.revenue - a.revenue;
    })
    .slice(0, limit);
}
