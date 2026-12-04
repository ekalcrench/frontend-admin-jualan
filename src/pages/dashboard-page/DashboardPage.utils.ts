import dayjs from "dayjs";
import "dayjs/locale/id";
import isoWeek from "dayjs/plugin/isoWeek";
import { OrderResponse } from "@/types/order";
import {
  DashboardDatePreset,
  DateRangeValue,
  SalesTrendGroupBy,
  SalesTrendPoint,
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

export function getPreviousDateRange(
  startDate?: string,
  endDate?: string,
): DateRangeValue | null {
  if (!startDate || !endDate) return null;

  const start = dayjs(startDate);
  const end = dayjs(endDate);
  if (!start.isValid() || !end.isValid()) return null;

  const diffDays = Math.max(
    0,
    end.startOf("day").diff(start.startOf("day"), "day"),
  );
  const prevEnd = start.subtract(1, "day").endOf("day");
  const prevStart = prevEnd.subtract(diffDays, "day").startOf("day");

  return {
    startDate: prevStart.toISOString(),
    endDate: prevEnd.toISOString(),
  };
}

function calculateOrderGrossProfit(order: OrderResponse): number {
  if (!order.orderItems?.length) return 0;

  return order.orderItems.reduce((sum, item) => {
    const subtotal = Number(item.subtotal ?? 0);
    const unitCost = Number(item.unitCost ?? 0);
    const quantity = Number(item.quantity ?? 0);
    return sum + (subtotal - unitCost * quantity);
  }, 0);
}

export function buildSalesTrendData(
  orders: OrderResponse[],
  groupBy: SalesTrendGroupBy,
  startDate?: string,
  endDate?: string,
): SalesTrendPoint[] {
  const bucketMap = new Map<string, SalesTrendPoint>();

  // Pre-populate continuous date buckets when a valid range is available
  if (startDate && endDate) {
    let cursor = dayjs(startDate);
    const end = dayjs(endDate);

    if (cursor.isValid() && end.isValid() && !cursor.isAfter(end)) {
      const unit =
        groupBy === "daily" ? "day" : groupBy === "weekly" ? "week" : "month";
      cursor =
        groupBy === "weekly" ? cursor.startOf("isoWeek") : cursor.startOf(unit);
      const limitEnd =
        groupBy === "weekly" ? end.endOf("isoWeek") : end.endOf(unit);

      let safetyCount = 0;
      while (!cursor.isAfter(limitEnd) && safetyCount < 120) {
        const key =
          groupBy === "daily"
            ? cursor.format("YYYY-MM-DD")
            : groupBy === "weekly"
              ? `${cursor.isoWeekYear()}-W${String(cursor.isoWeek()).padStart(2, "0")}`
              : cursor.format("YYYY-MM");

        const label =
          groupBy === "daily"
            ? cursor.format("DD MMM")
            : groupBy === "weekly"
              ? `${cursor.startOf("isoWeek").format("DD MMM")}`
              : cursor.format("MMM YYYY");

        if (!bucketMap.has(key)) {
          bucketMap.set(key, {
            bucketKey: key,
            label,
            revenue: 0,
            grossProfit: 0,
          });
        }

        cursor = cursor.add(
          1,
          groupBy === "daily" ? "day" : groupBy === "weekly" ? "week" : "month",
        );
        safetyCount += 1;
      }
    }
  }

  for (const order of orders) {
    const created = dayjs(order.createdAt);
    if (!created.isValid()) continue;

    const key =
      groupBy === "daily"
        ? created.format("YYYY-MM-DD")
        : groupBy === "weekly"
          ? `${created.isoWeekYear()}-W${String(created.isoWeek()).padStart(2, "0")}`
          : created.format("YYYY-MM");

    const label =
      groupBy === "daily"
        ? created.format("DD MMM")
        : groupBy === "weekly"
          ? `${created.startOf("isoWeek").format("DD MMM")}`
          : created.format("MMM YYYY");

    const existing = bucketMap.get(key) ?? {
      bucketKey: key,
      label,
      revenue: 0,
      grossProfit: 0,
    };

    existing.revenue += Number(order.totalAmount ?? 0);
    existing.grossProfit += calculateOrderGrossProfit(order);
    bucketMap.set(key, existing);
  }

  return Array.from(bucketMap.values()).sort((a, b) =>
    a.bucketKey.localeCompare(b.bucketKey),
  );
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

export function getCustomerDisplayName(order: OrderResponse): string | null {
  if (order.type === "DELIVERY" && order.deliveryOrder?.name) {
    return order.deliveryOrder.name;
  }
  if (order.type === "TAKEAWAY" && order.takeawayOrder?.name) {
    return order.takeawayOrder.name;
  }
  if (order.type === "DINE_IN" && order.dineInOrder?.name) {
    return order.dineInOrder.name;
  }
  return null;
}
