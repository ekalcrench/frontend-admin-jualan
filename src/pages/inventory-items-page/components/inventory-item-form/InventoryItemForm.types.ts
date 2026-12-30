import { InventoryItemResponse } from "@/types/inventoryItem";
import { DrawerProps } from "@mui/material";
import { Dispatch } from "react";

export interface InventoryItemFormProps extends DrawerProps {
  onOpen?: () => void;
  setIsFormOpen: Dispatch<boolean>;
  item?: InventoryItemResponse;
}
