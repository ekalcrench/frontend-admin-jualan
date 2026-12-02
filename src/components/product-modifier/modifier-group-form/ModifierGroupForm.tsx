import { Box, Button, Divider, Grid, Stack, Typography } from "@mui/material";
import CustomCheckbox from "@/components/custom-checkbox";
import CustomInput from "@/components/custom-input";
import CustomInputNumber from "@/components/custom-input-number";
import FormDrawer from "@/components/form-drawer";
import useModifierGroupForm from "./ModifierGroupForm.hooks";
import type { ModifierGroupFormProps } from "./ModifierGroupForm.types";

export default function ModifierGroupForm(props: ModifierGroupFormProps) {
  const { control, isMultiple, isRequired, isLoading, handleSubmit, onSubmit } =
    useModifierGroupForm(props);

  return (
    <FormDrawer
      open={props.open}
      onClose={props.onClose}
      onOpen={props.onOpen}
      disableCloseOnOutsideInteraction
      title={props.group ? "Edit Grup Variasi" : "Tambah Grup Variasi"}
      formProps={{ onSubmit: handleSubmit(onSubmit), noValidate: true }}
      footer={
        <Button type="submit" variant="contained" fullWidth loading={isLoading}>
          {props.group ? "Simpan Perubahan" : "Simpan Grup Variasi"}
        </Button>
      }
      size="medium"
    >
      <CustomInput
        name="name"
        control={control}
        label="Nama Grup Variasi"
        placeholder="Contoh: Extra Isian"
        renderErrorMessage
        disabled={isLoading}
      />

      <CustomInput
        name="description"
        control={control}
        label="Deskripsi (opsional)"
        placeholder="Contoh: Tambahan isian untuk menu soto"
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

      <CustomCheckbox
        name="isActive"
        control={control}
        label="Grup variasi aktif"
        disabled={isLoading}
      />

      <Divider sx={{ marginTop: "16px", marginBottom: "20px" }} />

      <Typography sx={{ fontWeight: 600, marginBottom: "8px" }}>
        Aturan Memilih Variasi
      </Typography>

      <Stack spacing={0.5}>
        <CustomCheckbox
          name="isRequired"
          control={control}
          label="Wajib dipilih pelanggan"
          disabled={isLoading}
        />

        <CustomCheckbox
          name="isMultiple"
          control={control}
          label="Izinkan memilih lebih dari satu"
          disabled={isLoading}
        />
      </Stack>

      <Grid container columnSpacing={2} sx={{ marginTop: "12px" }}>
        <Grid size={6}>
          <CustomInputNumber
            name="minSelection"
            control={control}
            label="Jumlah Minimum"
            placeholder="0"
            allowNegative={false}
            decimalScale={0}
            renderErrorMessage
            disabled={isLoading || !isMultiple}
          />
        </Grid>
        <Grid size={6}>
          <CustomInputNumber
            name="maxSelection"
            control={control}
            label="Jumlah Maksimum"
            placeholder="1"
            allowNegative={false}
            decimalScale={0}
            renderErrorMessage
            disabled={isLoading || !isMultiple}
          />
        </Grid>
      </Grid>

      <Box sx={{ marginBottom: "16px" }}>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {isMultiple
            ? isRequired
              ? "Atur jumlah minimum dengan minimal 1 karena wajib dipilih pelanggan"
              : "Atur jumlah minimum dan maksimum variasi yang dapat dipilih pelanggan"
            : "Izinkan memilih lebih dari satu variasi untuk mengatur batas minimum dan maksimum"}
        </Typography>
      </Box>
    </FormDrawer>
  );
}
