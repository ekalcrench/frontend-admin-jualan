import {
  OrderFilterPayload,
  OrderOverviewParams,
  OrderSalesTrendParams,
} from "@/types/order";

export const ordersKeys = {
  all: ["orders"] as const,

  lists: ["orders", "list"] as const,
  list: (params: OrderFilterPayload) => ["orders", "list", params] as const,

  periodOrders: ["orders", "period"] as const,
  periodOrder: (params: OrderOverviewParams) =>
    ["orders", "period", params] as const,

  details: ["orders", "detail"] as const,
  detail: (id?: string) => ["orders", "detail", id] as const,

  overviews: ["orders", "overviews"] as const,
  overview: (params: OrderOverviewParams) =>
    ["orders", "overviews", params] as const,

  overviewItems: ["orders", "overview-items"] as const,
  overviewItem: (params: OrderOverviewParams) =>
    ["orders", "overview-items", params] as const,

  recent: ["orders", "recent"] as const,

  salesTrends: ["orders", "sales-trend"] as const,
  salesTrend: (params: OrderSalesTrendParams) =>
    ["orders", "sales-trend", params] as const,
};
