import type { InventoryLotResponse } from "@/types/inventoryLot";
import type { DrawerProps } from "@mui/material";
import type { Dispatch } from "react";

export interface InventoryLotFormProps extends DrawerProps {
  onOpen?: () => void;
  setIsFormOpen: Dispatch<boolean>;
  lot: InventoryLotResponse;
}

export interface InventoryLotFormValues {
  remainingQuantity: number | null;
  receivedAt: string;
  expiredAt: string;
}
