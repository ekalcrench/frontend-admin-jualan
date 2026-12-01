import { DialogProps } from "@mui/material/Dialog";

export interface ModalConfirmationProps {
  isOpen: boolean;
  message: string;
  confirmColor?:
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
  confirmText?: string;
  cancelText?: string;
  title?: string;
  dialogProps?: Omit<DialogProps, "open">;

  onCancel?(): void;
  onConfirm?(): void;
}
