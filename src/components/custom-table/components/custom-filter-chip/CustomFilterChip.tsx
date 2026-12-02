import { useState } from "react";
import { Autocomplete, Chip, TextField } from "@mui/material";
import { CustomFilterChipProps } from "./CustomFilterChip.types";

export default function CustomFilterChip<Value extends string>({
  label,
  value,
  options,
  onChange,
}: CustomFilterChipProps<Value>) {
  const [isEditing, setIsEditing] = useState(false);
  const selectedLabel = options.find((option) => option.value === value)?.label;
  const selectedOption =
    value === undefined
      ? null
      : (options.find((option) => option.value === value) ?? null);

  return isEditing ? (
    <Autocomplete
      autoHighlight
      openOnFocus
      selectOnFocus
      options={options}
      value={selectedOption}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, selected) =>
        option.value === selected.value
      }
      onChange={(_, option, reason) => {
        onChange(option?.value);
        if (reason === "selectOption") {
          setIsEditing(false);
        }
      }}
      onClose={(_, reason) => {
        if (reason === "blur") {
          setIsEditing(false);
        }
      }}
      noOptionsText="Tidak ada pilihan"
      clearText="Hapus pilihan"
      size="small"
      slotProps={{
        listbox: {
          sx: {
            maxHeight: 200,
            "& .MuiAutocomplete-option": {
              minHeight: "24px !important",
              height: "auto",
              py: "8px",
              px: "16px",
              fontSize: "13px",
            },
          },
        },
      }}
      sx={{
        width: "min(180px, calc(100vw - 32px))",
        "& .MuiInputBase-root": {
          height: 34,
          fontSize: "13px",
        },
        "& .MuiAutocomplete-input": {
          fontSize: "13px",
        },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          autoFocus
          size="small"
          sx={{
            "& .MuiInputBase-input": {
              fontSize: "13px",
              paddingLeft: "8px !important",
            },
          }}
          placeholder={`Cari ${label.toLowerCase()}...`}
        />
      )}
    />
  ) : (
    <Chip
      label={`${label}: ${selectedLabel ?? "Semua"}`}
      onClick={() => setIsEditing(true)}
      variant={value ? "filled" : "outlined"}
      aria-label={`${label} filter: ${selectedLabel ?? "Semua"}`}
    />
  );
}
