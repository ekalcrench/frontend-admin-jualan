import { BaseApiResponse } from "./api";
import { InventoryItemOptions, InventoryPolicy } from "./inventoryItem";
import { DefaultFilter } from "./table";

export type ProductStockManagement = "UNTRACKED" | "MANUAL" | "INVENTORY";
export type ProductCostingMethod = "AUTOMATIC" | "MANUAL";

export interface ProductFilterPayload extends DefaultFilter {
  search?: string;
}

export interface CreateProductIngredients {
  inventoryItemId: string;
  quantity: number;
}

export interface CreateProduct {
  name: string;
  sellingPrice: number;
  costingMethod: ProductCostingMethod;
  manualCost?: number;
  stockManagement: ProductStockManagement;
  inventoryPolicy: InventoryPolicy;
  stock?: number;
  productIngredients: CreateProductIngredients[];
}

export type EditProductIngredients =
  | (Partial<CreateProductIngredients> & {
      id: string;
    })
  | CreateProductIngredients;

export interface EditProduct extends Partial<
  Omit<CreateProduct, "productIngredients">
> {
  id: string;
  productIngredients?: EditProductIngredients[];
  deletedProductIngredientIds?: string[];
}

export interface ProductActivate {
  id: string;
  isActive: boolean;
}

interface ProductIngredients {
  id: string;
  quantity: number;
  unitCost: number | null;
  inventoryItem: InventoryItemOptions;
}

export interface ProductResponse extends BaseApiResponse {
  id: string;
  organizationId: string;
  name: string;
  sellingPrice: number;
  costingMethod: ProductCostingMethod;
  manualCost: number | null;
  isActive: boolean;
  stockManagement: ProductStockManagement;
  inventoryPolicy: InventoryPolicy;
  stock: number | null;
  productIngredients: ProductIngredients[];
}

export interface ProductOptions {
  id: string;
  name: string;
  sellingPrice: number;
  isActive: boolean;
  stockManagement: ProductStockManagement;
  inventoryPolicy: InventoryPolicy;
  stock: number | null;
}

export interface ProductLowestStock {
  name: string;
  stock: number;
}
