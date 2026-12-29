import type { ProductModifierGroupAssignedProduct } from "@/types/productModifier";

export interface AssignProductsDialogProps {
  open: boolean;
  modifierGroupId: string;
  assignedProducts: ProductModifierGroupAssignedProduct[];
  onClose(): void;
}

export interface AssignProductOptions {
  id: string;
  name: string;
  isActive: boolean;
}
