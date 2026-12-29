import { apiClient } from "@/config/api";
import { api } from "@/constants/api";
import { PaginatedData } from "@/types/table";
import {
  OrderFilterPayload,
  OrderResponse,
  OrderOverviewParams,
  OrderOverviewResponse,
  OrderOverviewItemsResponse,
  CreateOrder,
  EditOrder,
  OrderRecentResponse,
  OrderSalesTrendResponse,
  OrderSalesTrendParams,
  OrderTopProductsParams,
  OrderTopProductsResponse,
} from "@/types/order";

export async function fetchOrders(
  payload: OrderFilterPayload,
): Promise<PaginatedData<OrderResponse>> {
  const response = await apiClient.get<PaginatedData<OrderResponse>>(
    api.orders.base,
    {
      params: payload,
    },
  );
  return response.data;
}

export async function fetchOrderOverview(
  params: OrderOverviewParams,
): Promise<OrderOverviewResponse> {
  const response = await apiClient.get<OrderOverviewResponse>(
    api.orders.overview,
    {
      params,
    },
  );
  return response.data;
}

export async function fetchOrderOverviewItems(
  params: OrderOverviewParams,
): Promise<OrderOverviewItemsResponse> {
  const response = await apiClient.get<OrderOverviewItemsResponse>(
    api.orders.overviewItems,
    {
      params,
    },
  );
  return response.data;
}

export async function fetchOrderRecent(): Promise<OrderRecentResponse[]> {
  const response = await apiClient.get<OrderRecentResponse[]>(
    api.orders.recent,
  );
  return response.data;
}

export async function fetchOrderById(id: string): Promise<OrderResponse> {
  const response = await apiClient.get<OrderResponse>(api.orders.byId(id));
  return response.data;
}

export async function fetchOrderSalesTrend(
  params: OrderSalesTrendParams,
): Promise<OrderSalesTrendResponse> {
  const response = await apiClient.get<OrderSalesTrendResponse>(
    api.orders.salesTrend,
    {
      params,
    },
  );
  return response.data;
}

export async function fetchOrderTopProducts(
  params: OrderTopProductsParams,
): Promise<OrderTopProductsResponse[]> {
  const response = await apiClient.get<OrderTopProductsResponse[]>(
    api.orders.topProducts,
    {
      params,
    },
  );
  return response.data;
}

export async function createOrder(data: CreateOrder): Promise<OrderResponse> {
  const response = await apiClient.post<OrderResponse>(api.orders.base, data);
  return response.data;
}

export async function editOrder(data: EditOrder): Promise<OrderResponse> {
  const { id, ...remainingData } = data;
  const response = await apiClient.patch<OrderResponse>(
    api.orders.byId(data.id),
    remainingData,
  );
  return response.data;
}

export async function deleteOrder(id: string): Promise<boolean> {
  const response = await apiClient.delete<boolean>(api.orders.byId(id));
  return response.data;
}

export async function markPaidOrder(id: string): Promise<OrderResponse> {
  const response = await apiClient.post<OrderResponse>(api.orders.markPaid(id));
  return response.data;
}
