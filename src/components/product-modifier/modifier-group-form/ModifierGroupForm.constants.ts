import { z } from "zod";
import type {
  ModifierGroupFormProps,
  ModifierGroupFormValues,
} from "./ModifierGroupForm.types";

export const modifierGroupFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Masukkan nama grup variasi")
      .max(255, "Maksimal 255 karakter"),
    description: z.string().max(2000, "Maksimal 2000 karakter").optional(),
    isRequired: z.boolean(),
    isMultiple: z.boolean(),
    minSelection: z.number("Required").nullable(),
    maxSelection: z.number("Required").min(0, "Harus > 0"),
    isActive: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.minSelection === null) {
      context.addIssue({
        code: "custom",
        path: ["minSelection"],
        message: values.isRequired ? "Harus > 0" : "Required",
      });
    } else if (values.isRequired && values.minSelection < 1) {
      context.addIssue({
        code: "custom",
        path: ["minSelection"],
        message: "Harus > 0",
      });
    } else if (values.minSelection < 0) {
      context.addIssue({
        code: "custom",
        path: ["minSelection"],
        message: "Harus > 0",
      });
    }

    if (!values.isMultiple && values.maxSelection > 1) {
      context.addIssue({
        code: "custom",
        path: ["maxSelection"],
        message: "Maksimal 1",
      });
    }

    if (
      values.minSelection !== null &&
      values.maxSelection < values.minSelection
    ) {
      context.addIssue({
        code: "custom",
        path: ["minSelection"],
        message: "Maksimum > minimum",
      });
      context.addIssue({
        code: "custom",
        path: ["maxSelection"],
        message: "Maksimum > minimum",
      });
    }
  });

export const emptyModifierGroupFormValues: ModifierGroupFormValues = {
  name: "",
  description: "",
  isRequired: false,
  isMultiple: false,
  minSelection: 0,
  maxSelection: 1,
  isActive: true,
};

export function toModifierGroupFormValues(
  group: ModifierGroupFormProps["group"],
): ModifierGroupFormValues {
  if (!group) return { ...emptyModifierGroupFormValues };

  return {
    name: group.name,
    description: group.description ?? "",
    isRequired: group.isRequired,
    isMultiple: group.isMultiple,
    minSelection: group.minSelection,
    maxSelection: group.maxSelection,
    isActive: group.isActive,
  };
}
