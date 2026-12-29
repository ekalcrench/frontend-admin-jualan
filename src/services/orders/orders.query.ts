import { useQuery } from "@tanstack/react-query";
import { fiveMinutes } from "@/constants/time";
import { defaultParameter } from "@/constants/table";
import { PaginatedData } from "@/types/table";
import {
  OrderFilterPayload,
  OrderResponse,
  OrderOverviewParams,
  OrderOverviewResponse,
  OrderOverviewItemsResponse,
  OrderRecentResponse,
  OrderSalesTrendParams,
  OrderSalesTrendResponse,
} from "@/types/order";
import { ordersKeys } from "./orders.constants";
import {
  fetchOrderById,
  fetchOrders,
  fetchOrderOverview,
  fetchOrderOverviewItems,
  fetchOrderRecent,
  fetchOrderSalesTrend,
} from "./orders.api";

export function useOrderQuery(payload: OrderFilterPayload, enabled = true) {
  return useQuery<PaginatedData<OrderResponse>>({
    queryKey: ordersKeys.list(payload),
    queryFn: () => fetchOrders(payload),
    enabled,
    staleTime: fiveMinutes,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

async function fetchPeriodOrders(
  startDate?: string,
  endDate?: string,
): Promise<OrderResponse[]> {
  const pageSize = 100;
  const maxPages = 5;
  const firstPage = await fetchOrders({
    page: 1,
    size: pageSize,
    sortBy: defaultParameter.sortBy,
    startDate,
    endDate,
  });

  const allItems = [...(firstPage.items ?? [])];
  const totalPages = Math.min(firstPage.pagination?.totalPages ?? 1, maxPages);

  if (totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, index) =>
        fetchOrders({
          page: index + 2,
          size: pageSize,
          sortBy: defaultParameter.sortBy,
          startDate,
          endDate,
        }),
      ),
    );
    for (const pageData of remainingPages) {
      allItems.push(...(pageData.items ?? []));
    }
  }

  return allItems;
}

export function useOrderPeriodOrdersQuery(params: OrderOverviewParams) {
  return useQuery<OrderResponse[]>({
    queryKey: ordersKeys.periodOrder(params),
    queryFn: () => fetchPeriodOrders(params.startDate, params.endDate),
    staleTime: fiveMinutes,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

export function useOrderByIdQuery(id?: string) {
  return useQuery<OrderResponse>({
    queryKey: ordersKeys.detail(id),
    queryFn: () => {
      if (!id) {
        throw new Error("Order id is required");
      }

      return fetchOrderById(id);
    },
    enabled: Boolean(id),
    staleTime: fiveMinutes,
  });
}

export function useOrderOverviewQuery(params: OrderOverviewParams) {
  return useQuery<OrderOverviewResponse>({
    queryKey: ordersKeys.overview(params),
    queryFn: () => fetchOrderOverview(params),
    staleTime: fiveMinutes,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

export function useOrderOverviewItemsQuery(params: OrderOverviewParams) {
  return useQuery<OrderOverviewItemsResponse>({
    queryKey: ordersKeys.overviewItem(params),
    queryFn: () => fetchOrderOverviewItems(params),
    staleTime: fiveMinutes,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

export function useOrderRecentQuery() {
  return useQuery<OrderRecentResponse>({
    queryKey: ordersKeys.recent,
    queryFn: () => fetchOrderRecent(),
    staleTime: fiveMinutes,
  });
}

export function useOrderSalesTrendQuery(params: OrderSalesTrendParams) {
  return useQuery<OrderSalesTrendResponse>({
    queryKey: ordersKeys.salesTrend(params),
    queryFn: () => fetchOrderSalesTrend(params),
    staleTime: fiveMinutes,
  });
}
