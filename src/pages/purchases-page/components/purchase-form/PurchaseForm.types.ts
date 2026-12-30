import { LabelValue } from "@/types/generalTypes";
import { DrawerProps } from "@mui/material";
import { Dispatch } from "react";

export interface PurchaseFormProps extends DrawerProps {
  onOpen?: () => void;
  setIsFormOpen: Dispatch<boolean>;
  id?: string;
}

export interface PurchaseItemFormValues {
  id?: string;
  inventoryItemId: LabelValue<string> | null;
  quantity: number | null;
  packageSize: number | null;
  totalCost: number | null;
  isSameAsPurchaseAt: boolean;
  receivedAt: string;
  isHasNoExpired: boolean;
  expiredAt: string | undefined;
}

export interface PurchaseFormValues {
  supplierName: string;
  invoiceNumber: string;
  purchasedAt: string;
  purchaseItems: PurchaseItemFormValues[];
}
