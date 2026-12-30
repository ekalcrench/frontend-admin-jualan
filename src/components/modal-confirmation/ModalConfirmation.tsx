import { Dialog, Button } from "@mui/material";
import {
  TitleDialog,
  IconWrapperBox,
  ContentDialogText,
  ActionsDialogWarning,
  DialogPaperComponent,
} from "./ModalConfirmation.styles";
import { ModalConfirmationProps } from "./ModalConfirmation.types";
import { BoxCenter } from "@/styled/CustomBox";
import WarningIcon from "@mui/icons-material/Warning";

export default function ModalConfirmation({
  cancelText,
  confirmColor,
  confirmText,
  message,
  title,
  dialogProps,
  isOpen,
  onCancel,
  onConfirm,
}: ModalConfirmationProps) {
  return (
    <Dialog
      {...dialogProps}
      open={isOpen}
      PaperComponent={DialogPaperComponent}
      keepMounted
    >
      <TitleDialog>{title ?? "Warning!"}</TitleDialog>

      <IconWrapperBox>
        <WarningIcon sx={{ fontSize: "80px" }} color="warning" />
      </IconWrapperBox>

      <BoxCenter>
        <ContentDialogText>{message}</ContentDialogText>
      </BoxCenter>

      <ActionsDialogWarning>
        <Button onClick={onCancel} variant="outlined" sx={{ width: "6rem" }}>
          {cancelText ?? "Tidak"}
        </Button>
        <Button
          onClick={onConfirm}
          color={confirmColor ?? "success"}
          sx={{ width: "6rem", marginLeft: "1rem" }}
        >
          {confirmText ?? "Iya"}
        </Button>
      </ActionsDialogWarning>
    </Dialog>
  );
}
