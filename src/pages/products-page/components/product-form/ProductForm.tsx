import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";
import { Controller } from "react-hook-form";
import CustomAutocomplete from "@/components/custom-autocomplete";
import CustomCheckbox from "@/components/custom-checkbox";
import CustomInput from "@/components/custom-input";
import CustomInputNumber from "@/components/custom-input-number";
import FormDrawer from "@/components/form-drawer";
import { inventoryUnitLabels } from "@/constants/inventoryItem";
import { BoxFlexEnd, BoxFlexSpaceBetween } from "@/styled/CustomBox";
import useProductForm from "./ProductForm.hooks";
import type { ProductFormProps } from "./ProductForm.types";
import { emptyProductIngredient } from "./ProductForm.constants";
import ProductModifierSection from "../product-modifier-section";

export default function ProductForm(props: ProductFormProps) {
  const {
    control,
    fields,
    stockManagement,
    handleStockManagementChange,
    costingMethod,
    inventoryItemOptions,
    productIngredientInventoryUnits,
    isLoading,
    isLoadingGetOptions,
    modifierGroupOptions,
    selectedModifierGroupIds,
    canManage,
    isModifierGroupsLoading,
    isModifierGroupsError,
    append,
    refetchModifierGroups,
    handleRemoveProductIngredient,
    handleModifierGroupChange,
    handleSubmit,
    onSubmit,
  } = useProductForm(props);

  return (
    <FormDrawer
      open={props.open}
      onClose={props.onClose}
      onOpen={props.onOpen}
      disableCloseOnOutsideInteraction
      title={props.id ? "Edit Produk" : "Tambah Produk"}
      formProps={{ onSubmit: handleSubmit(onSubmit) }}
      footer={
        <Button type="submit" variant="contained" fullWidth loading={isLoading}>
          Simpan Produk
        </Button>
      }
      size="large"
    >
      <Grid container columnSpacing={1.5}>
        <Grid size={{ xs: 12, md: 8 }}>
          <CustomInput
            name="name"
            control={control}
            label="Nama Produk"
            placeholder="Contoh: Paket nasi ayam"
            renderErrorMessage
            disabled={isLoading}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <CustomInputNumber
            name="sellingPrice"
            control={control}
            label="Harga Jual"
            placeholder="25.000"
            startAdornment="Rp."
            renderErrorMessage
            disabled={isLoading}
          />
        </Grid>
      </Grid>

      <Box
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "20px",
        }}
      >
        <Typography sx={{ fontWeight: 600, marginBottom: "4px" }}>
          Harga Modal
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", marginBottom: "8px" }}
        >
          Pilih cara menghitung harga modal produk
        </Typography>
        <FormControl component="fieldset" fullWidth>
          <Controller
            name="costingMethod"
            control={control}
            render={({ field }) => (
              <RadioGroup
                {...field}
                onChange={(_event, value) => field.onChange(value)}
              >
                <FormControlLabel
                  value="AUTOMATIC"
                  control={<Radio size="small" />}
                  label={
                    <Typography variant="body2">
                      Otomatis dari total biaya bahan
                    </Typography>
                  }
                />
                <FormControlLabel
                  value="MANUAL"
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">Isi Manual</Typography>}
                />
              </RadioGroup>
            )}
          />
        </FormControl>

        {costingMethod === "MANUAL" && (
          <CustomInputNumber
            name="manualCost"
            control={control}
            placeholder="Contoh: 10.000"
            startAdornment="Rp."
            renderErrorMessage
            disabled={isLoading}
            boxFieldWrapperProps={{ sx: { marginTop: "8px" } }}
          />
        )}
      </Box>

      <CustomCheckbox
        name="isActive"
        control={control}
        label="Produk aktif"
        disabled={isLoading}
      />
      <Typography
        variant="body2"
        sx={{
          marginLeft: "32px",
          marginBottom: "20px",
          color: "text.secondary",
        }}
      >
        Produk nonaktif tidak akan muncul saat membuat pesanan baru
      </Typography>

      <Box
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "20px",
        }}
      >
        <Typography sx={{ fontWeight: 600, marginBottom: "4px" }}>
          Manajemen Stok
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", marginBottom: "8px" }}
        >
          Pilih bagaimana stok produk dikelola
        </Typography>
        <FormControl component="fieldset" fullWidth>
          <Controller
            name="stockManagement"
            control={control}
            render={({ field }) => (
              <RadioGroup
                {...field}
                onChange={(_event, value) => {
                  field.onChange(value);
                  handleStockManagementChange(value);
                }}
              >
                <FormControlLabel
                  value="UNTRACKED"
                  control={<Radio size="small" />}
                  label={
                    <Typography variant="body2">Selalu tersedia</Typography>
                  }
                />
                <FormControlLabel
                  value="MANUAL"
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">Atur sendiri</Typography>}
                />
                <FormControlLabel
                  value="INVENTORY"
                  control={<Radio size="small" />}
                  label={
                    <Typography variant="body2">
                      Diatur berdasarkan jumlah bahan
                    </Typography>
                  }
                />
              </RadioGroup>
            )}
          />
        </FormControl>

        {stockManagement === "MANUAL" && (
          <CustomInputNumber
            name="stock"
            control={control}
            label="Jumlah Stok"
            placeholder="Contoh: 10"
            decimalScale={0}
            renderErrorMessage
            disabled={isLoading}
            boxFieldWrapperProps={{ sx: { marginTop: "8px" } }}
          />
        )}

        {stockManagement === "INVENTORY" && (
          <FormControl
            component="fieldset"
            fullWidth
            sx={{ marginTop: "12px" }}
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

      <Typography sx={{ fontWeight: 600, marginBottom: "4px" }}>
        Bahan Produk
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", marginBottom: "16px" }}
      >
        Atur bahan untuk perhitungan HPP. Jika manajemen stok diatur berdasarkan
        jumlah bahan, maka stok bahan akan berkurang secara otomatis.
      </Typography>

      <Stack spacing={2}>
        {fields.map((field, index) => {
          const selectedInventoryItemUnit =
            productIngredientInventoryUnits[index];

          return (
            <Box
              key={field.id}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "16px",
                padding: "12px 16px 4px",
              }}
            >
              <BoxFlexSpaceBetween sx={{ marginBottom: "12px" }}>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600 }}
                >{`Bahan ke-${index + 1}`}</Typography>
                <IconButton
                  aria-label={`Hapus bahan ${index + 1}`}
                  color="error"
                  disabled={isLoading}
                  onClick={() => handleRemoveProductIngredient(index)}
                  size="small"
                >
                  <DeleteIcon />
                </IconButton>
              </BoxFlexSpaceBetween>

              <Grid container columnSpacing={1.5}>
                <Grid size={{ xs: 12, md: 8 }}>
                  <CustomAutocomplete
                    label="Nama"
                    boxFieldWrapperProps={{ sx: { flex: 1 } }}
                    control={control}
                    name={`productIngredients.${index}.inventoryItemId`}
                    placeholder="Ketik untuk mencari barang"
                    renderErrorMessage
                    disabled={isLoading}
                    autocompleteProps={{
                      options: (inventoryItemOptions ?? []).map((item) => ({
                        label: `${item.name} (${inventoryUnitLabels[item.unit]})`,
                        value: item.id,
                      })),
                      loading: isLoadingGetOptions,
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <CustomInputNumber
                    name={`productIngredients.${index}.quantity`}
                    control={control}
                    label="Jumlah"
                    placeholder="Contoh: 30"
                    endAdornment={
                      selectedInventoryItemUnit
                        ? inventoryUnitLabels[selectedInventoryItemUnit]
                        : undefined
                    }
                    renderErrorMessage
                    disabled={isLoading}
                  />
                </Grid>
              </Grid>
            </Box>
          );
        })}
      </Stack>

      <BoxFlexEnd sx={{ marginTop: fields.length ? "16px" : "0px" }}>
        <Button
          size="small"
          startIcon={<AddIcon />}
          disabled={isLoading}
          onClick={() => append(emptyProductIngredient)}
        >
          Tambah Bahan
        </Button>
      </BoxFlexEnd>

      <Divider sx={{ marginTop: "24px", marginBottom: "24px" }} />

      <ProductModifierSection
        options={modifierGroupOptions}
        selectedIds={selectedModifierGroupIds}
        onChange={handleModifierGroupChange}
        isLoading={isModifierGroupsLoading}
        isError={isModifierGroupsError}
        onRetry={refetchModifierGroups}
        disabled={!canManage || isLoading}
      />
    </FormDrawer>
  );
}
