import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { Controller } from "react-hook-form";
import CustomAutocomplete from "@/components/custom-autocomplete";
import CustomCheckbox from "@/components/custom-checkbox";
import CustomInput from "@/components/custom-input";
import CustomInputNumber from "@/components/custom-input-number";
import FormDrawer from "@/components/form-drawer";
import { inventoryUnitLabels } from "@/constants/inventoryItem";
import type { LabelValue } from "@/types/generalTypes";
import useModifierOptionForm from "./ModifierOptionForm.hooks";
import type { OptionFormProps } from "./ModifierOptionForm.types";

export default function ModifierOptionForm(props: OptionFormProps) {
  const {
    control,
    isLoading,
    isLoadingInventoryItems,
    isInventoryItemsEmpty,
    inventoryItemOptions,
    hasSelectedInventoryItem,
    trackInventory,
    selectedInventoryItemUnit,
    handleInventoryItemChange,
    handleSubmit,
    onSubmit,
  } = useModifierOptionForm(props);

  return (
    <FormDrawer
      open={props.open}
      onClose={props.onClose}
      onOpen={props.onOpen}
      disableCloseOnOutsideInteraction
      title={props.option ? "Edit Opsi Variasi" : "Tambah Opsi Variasi"}
      formProps={{ onSubmit: handleSubmit(onSubmit), noValidate: true }}
      footer={
        <Button type="submit" variant="contained" fullWidth loading={isLoading}>
          {props.option ? "Simpan Perubahan" : "Simpan Opsi"}
        </Button>
      }
    >
      <CustomInput
        name="name"
        control={control}
        label="Nama Opsi"
        placeholder="Contoh: Ayam Suwir"
        renderErrorMessage
        disabled={isLoading}
      />

      <CustomInput
        name="description"
        control={control}
        label="Deskripsi (opsional)"
        placeholder="Contoh: Ayam suwir pedas"
        renderErrorMessage
        disabled={isLoading}
        textFieldProps={{
          multiline: true,
          minRows: 2,
          slotProps: {
            input: {
              sx: {
                height: "auto",
                padding: "12px 14px",
              },
            },
          },
        }}
      />

      <CustomInputNumber
        name="price"
        control={control}
        label="Harga Tambahan"
        placeholder="0"
        startAdornment="Rp."
        allowNegative={false}
        decimalScale={2}
        renderErrorMessage
        disabled={isLoading}
      />

      <CustomCheckbox
        name="isActive"
        control={control}
        label="Opsi aktif"
        disabled={isLoading}
      />

      <Divider sx={{ marginBottom: "20px", marginTop: "16px" }} />

      <Typography sx={{ fontWeight: 600, marginBottom: "4px" }}>
        Pemakaian Stok
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", marginBottom: "20px" }}
      >
        Hubungkan opsi variasi dengan barang persediaan untuk menghitung modal
      </Typography>

      <CustomAutocomplete
        control={control}
        name="inventoryItemId"
        label="Barang Persediaan"
        placeholder="Pilih barang persediaan"
        renderErrorMessage
        disabled={isLoading}
        autocompleteProps={{
          options: inventoryItemOptions,
          loading: isLoadingInventoryItems,
          loadingText: "Memuat barang persediaan...",
          isOptionEqualToValue: (option, value) =>
            (option as LabelValue<string>).value ===
            (value as LabelValue<string>).value,
          noOptionsText: "Barang persediaan tidak ditemukan",
          onChange: (_event, value) => {
            handleInventoryItemChange(value as LabelValue<string> | null);
          },
        }}
      />

      {hasSelectedInventoryItem && (
        <CustomInputNumber
          name="inventoryQuantity"
          control={control}
          label="Jumlah Persediaan"
          placeholder="Contoh: 30"
          allowNegative={false}
          decimalScale={2}
          endAdornment={
            selectedInventoryItemUnit
              ? inventoryUnitLabels[selectedInventoryItemUnit]
              : undefined
          }
          renderErrorMessage
          disabled={isLoading}
        />
      )}

      {isInventoryItemsEmpty ? (
        <Typography
          variant="body2"
          sx={{
            marginTop: "4px",
            marginBottom: "20px",
            color: "text.secondary",
          }}
        >
          Belum ada barang persediaan aktif. Tambahkan barang persediaan
          terlebih dahulu jika opsi ini menggunakan bahan persediaan.
        </Typography>
      ) : null}

      {hasSelectedInventoryItem && (
        <Box
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "16px",
            padding: "8px 16px 16px",
            marginTop: "4px",
          }}
        >
          <CustomCheckbox
            name="trackInventory"
            control={control}
            label="Aktifkan pelacakan bahan"
            disabled={isLoading}
          />
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", marginLeft: "32px" }}
          >
            Otomatis kurangi stok bahan dari persediaan lot saat opsi ini
            dipilih
          </Typography>

          {trackInventory && (
            <FormControl
              component="fieldset"
              fullWidth
              sx={{ marginTop: "16px" }}
            >
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, marginBottom: "12px" }}
              >
                Pengaturan:
              </Typography>
              <Controller
                name="inventoryPolicy"
                control={control}
                render={({ field }) => (
                  <RadioGroup {...field} sx={{ gap: "8px" }}>
                    <FormControlLabel
                      value="STRICT"
                      control={<Radio size="small" />}
                      label={
                        <Box>
                          <Typography variant="body2" sx={{ lineHeight: 1.3 }}>
                            Ketat
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "text.secondary" }}
                          >
                            Cegah penjualan saat stok bahan tidak mencukupi
                          </Typography>
                        </Box>
                      }
                    />
                    <FormControlLabel
                      value="ALLOW_NEGATIVE"
                      control={<Radio size="small" />}
                      label={
                        <Box>
                          <Typography variant="body2" sx={{ lineHeight: 1.3 }}>
                            Longgar
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "text.secondary" }}
                          >
                            Izinkan penjualan meski stok bahan tidak mencukupi
                          </Typography>
                        </Box>
                      }
                    />
                  </RadioGroup>
                )}
              />
            </FormControl>
          )}
        </Box>
      )}
    </FormDrawer>
  );
}
