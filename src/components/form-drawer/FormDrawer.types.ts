import type { FormHTMLAttributes, ReactNode } from "react";
import { DrawerProps } from "@mui/material";

export type FormDrawerSize = "small" | "medium" | "large";

export interface FormDrawerProps extends DrawerProps {
  title: string;
  onOpen?: () => void;
  disableCloseOnOutsideInteraction?: boolean;
  size?: FormDrawerSize;
  formProps?: FormHTMLAttributes<HTMLFormElement>;
  footer?: ReactNode;
}
