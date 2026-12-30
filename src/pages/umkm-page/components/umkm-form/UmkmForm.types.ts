import { DrawerProps } from "@mui/material";
import z from "zod";
import { umkmFormSchema } from "./UmkmForm.constants";
import { Dispatch } from "react";
import { OrganizationResponse } from "@/types/organization";

export interface UmkmFormProps extends DrawerProps {
  onOpen?: () => void;
  setIsFormOpen: Dispatch<boolean>;
  onSuccess?: (organization: OrganizationResponse) => void;
  id?: string;
}

export type UmkmFormValues = z.infer<typeof umkmFormSchema>;
