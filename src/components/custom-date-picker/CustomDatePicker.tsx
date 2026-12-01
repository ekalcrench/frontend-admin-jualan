import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import type { SxProps, Theme } from "@mui/material/styles";
import { FieldValues, useController } from "react-hook-form";
import dayjs from "dayjs";
import { borderRadiusCard, boxShadowCard } from "@/constants/styled";
import { BoxFieldWrapper } from "@/styled/CustomBox";
import {
  TypographyErrorInput,
  TypographyInputLabel,
} from "@/styled/CustomTypography";
import { CustomDatePickerProps } from "./CustomDatePicker.types";
import "dayjs/locale/id";
import { DatePickerStyled } from "./CustomDatePicker.styles";

const mergeSx = (
  baseSx: SxProps<Theme>,
  customSx?: SxProps<Theme>,
): SxProps<Theme> => [
  ...(Array.isArray(baseSx) ? baseSx : [baseSx]),
  ...(Array.isArray(customSx) ? customSx : customSx ? [customSx] : []),
];

export default function CustomDatePicker<Field extends FieldValues>({
  // Props
  boxFieldWrapperProps,
  datePickerProps,
  textFieldProps,
  disabled,
  label,
  renderErrorMessage,
  overrideOnChange,

  // Controller Props
  name,
  control,
  ...rest
}: CustomDatePickerProps<Field>) {
  const { field, fieldState } = useController({
    name,
    control,
    ...rest,
  });

  const isError = !!fieldState.error;
  const errorMessage =
    typeof fieldState.error?.message === "string"
      ? fieldState.error.message
      : undefined;
  const pickerValue = field.value ? dayjs(field.value) : null;
  const pickerTextFieldSlotProps = datePickerProps?.slotProps?.textField;
  const pickerLayoutSlotProps = datePickerProps?.slotProps?.layout;
  const pickerActionBarSlotProps = datePickerProps?.slotProps?.actionBar;
  const pickerDesktopPaperSlotProps = datePickerProps?.slotProps?.desktopPaper;
  const pickerMobilePaperSlotProps = datePickerProps?.slotProps?.mobilePaper;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="id">
      <BoxFieldWrapper
        {...boxFieldWrapperProps}
        renderErrorMessage={renderErrorMessage}
      >
        {label && <TypographyInputLabel>{label}</TypographyInputLabel>}
        <DatePickerStyled
          {...datePickerProps}
          desktopModeMediaQuery={
            datePickerProps?.desktopModeMediaQuery ??
            "@media (min-width: 600px)"
          }
          value={pickerValue}
          onChange={(value, context) => {
            if (typeof datePickerProps?.onChange === "function") {
              datePickerProps.onChange(value, context);

              if (overrideOnChange) return;
            }

            field.onChange(value?.toISOString() ?? "");
          }}
          slotProps={{
            ...datePickerProps?.slotProps,
            layout: {
              ...pickerLayoutSlotProps,
              sx: mergeSx(
                {
                  "@media (max-width: 599.95px)": {
                    width: "100%",
                    minWidth: 0,
                    "& .MuiDateCalendar-root": {
                      width: "100%",
                      minWidth: 0,
                    },
                  },
                },
                pickerLayoutSlotProps?.sx,
              ),
            },
            actionBar: (ownerState) => {
              const actionBarProps =
                typeof pickerActionBarSlotProps === "function"
                  ? pickerActionBarSlotProps(ownerState)
                  : pickerActionBarSlotProps;

              return {
                ...actionBarProps,
                sx: mergeSx(
                  {
                    "& .MuiButton-root:first-of-type": {
                      color: "secondary.main",
                      border: "1px solid",
                      borderColor: "secondary.main",
                      backgroundColor: "transparent",
                      "&:hover": {
                        backgroundColor: "action.hover",
                      },
                    },
                  },
                  actionBarProps?.sx,
                ),
              };
            },
            desktopPaper: (ownerState) => {
              const paperProps =
                typeof pickerDesktopPaperSlotProps === "function"
                  ? pickerDesktopPaperSlotProps(ownerState)
                  : pickerDesktopPaperSlotProps;

              return {
                ...paperProps,
                sx: mergeSx(
                  {
                    borderRadius: borderRadiusCard,
                    boxShadow: boxShadowCard,
                  },
                  paperProps?.sx,
                ),
              };
            },
            mobilePaper: {
              ...pickerMobilePaperSlotProps,
              sx: mergeSx(
                {
                  borderRadius: borderRadiusCard,
                  boxShadow: boxShadowCard,
                  "&.MuiDialog-paper": {
                    boxSizing: "border-box",
                    width: "min(360px, 90vw)",
                    maxWidth: "calc(90vw)",
                    minWidth: 0,
                    margin: "4px",
                  },
                },
                pickerMobilePaperSlotProps?.sx,
              ),
            },
            textField: (ownerState) => ({
              ...(typeof pickerTextFieldSlotProps === "function"
                ? pickerTextFieldSlotProps(ownerState)
                : pickerTextFieldSlotProps),
              ...textFieldProps,
              error: isError,
              fullWidth: true,
            }),
          }}
          disabled={disabled}
          isError={isError}
        />
        {renderErrorMessage && errorMessage && (
          <TypographyErrorInput color="error">
            {errorMessage}
          </TypographyErrorInput>
        )}
      </BoxFieldWrapper>
    </LocalizationProvider>
  );
}
