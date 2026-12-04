import {
  Box,
  Button,
  ButtonGroup,
  Collapse,
  Stack,
  Typography,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SearchIcon from "@mui/icons-material/Search";
import { zodResolver } from "@hookform/resolvers/zod";
import { Resolver, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { z } from "zod";
import CustomDatePicker from "@/components/custom-date-picker";
import {
  CustomDateFilterValues,
  DashboardDatePreset,
} from "../../DashboardPage.types";

const customDateSchema = z
  .object({
    startDate: z.string().min(1, "Tanggal mulai wajib diisi"),
    endDate: z.string().min(1, "Tanggal akhir wajib diisi"),
  })
  .refine(
    (data) => {
      const start = dayjs(data.startDate);
      const end = dayjs(data.endDate);
      if (!start.isValid() || !end.isValid()) return true;
      return !end.isBefore(start, "day");
    },
    {
      message: "Tanggal akhir tidak boleh sebelum tanggal mulai",
      path: ["endDate"],
    },
  );

export interface DashboardDateFilterProps {
  datePreset: DashboardDatePreset;
  startDate: string;
  endDate: string;
  onSelectPreset: (preset: Exclude<DashboardDatePreset, "CUSTOM">) => void;
  onApplyCustomRange: (startDate: string, endDate: string) => void;
}

const PRESET_OPTIONS: Array<{
  value: Exclude<DashboardDatePreset, "CUSTOM">;
  label: string;
}> = [
  { value: "TODAY", label: "Hari Ini" },
  { value: "LAST_7_DAYS", label: "7 Hari Terakhir" },
  { value: "LAST_30_DAYS", label: "30 Hari Terakhir" },
  { value: "THIS_MONTH", label: "Bulan Ini" },
];

export default function DashboardDateFilter({
  datePreset,
  startDate,
  endDate,
  onSelectPreset,
  onApplyCustomRange,
}: DashboardDateFilterProps) {
  const [openCustom, setOpenCustom] = useState(datePreset === "CUSTOM");

  const { control, handleSubmit, reset } = useForm<CustomDateFilterValues>({
    resolver: zodResolver(customDateSchema) as Resolver<CustomDateFilterValues>,
    mode: "onChange",
    defaultValues: {
      startDate,
      endDate,
    },
  });

  useEffect(() => {
    reset({ startDate, endDate });
  }, [startDate, endDate, reset]);

  const handlePresetClick = (preset: Exclude<DashboardDatePreset, "CUSTOM">) => {
    setOpenCustom(false);
    onSelectPreset(preset);
  };

  const handleCustomClick = () => {
    setOpenCustom((prev) => !prev);
  };

  const onSubmit = (values: CustomDateFilterValues) => {
    const normalizedStart = dayjs(values.startDate).startOf("day").toISOString();
    const normalizedEnd = dayjs(values.endDate).endOf("day").toISOString();
    onApplyCustomRange(normalizedStart, normalizedEnd);
    setOpenCustom(false);
  };

  return (
    <Stack spacing={1.5} sx={{ width: "100%" }}>
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          WebkitOverflowScrolling: "touch",
          pb: "2px",
        }}
      >
        <ButtonGroup
          size="small"
          sx={{
            width: "max-content",
            flexWrap: "nowrap",
            "& .MuiButton-root": {
              minHeight: "36px",
              px: 1.5,
              fontSize: "0.8125rem",
              whiteSpace: "nowrap",
            },
          }}
        >
          {PRESET_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant={datePreset === option.value ? "contained" : "outlined"}
              onClick={() => handlePresetClick(option.value)}
            >
              {option.label}
            </Button>
          ))}
          <Button
            variant={
              datePreset === "CUSTOM" || openCustom ? "contained" : "outlined"
            }
            startIcon={<CalendarTodayIcon sx={{ fontSize: 16 }} />}
            onClick={handleCustomClick}
          >
            Custom
          </Button>
        </ButtonGroup>
      </Box>

      <Collapse in={openCustom} sx={{ width: "100%" }}>
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            p: 2,
            borderRadius: "12px",
            border: "1px solid",
            borderColor: "border.main",
            backgroundColor: "background.paper",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ alignItems: { xs: "stretch", sm: "flex-start" } }}
          >
            <CustomDatePicker
              control={control}
              name="startDate"
              boxFieldWrapperProps={{
                sx: { flex: 1, minWidth: 0 },
              }}
              renderErrorMessage
            />
            <Typography
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                height: "40px",
                color: "text.secondary",
              }}
            >
              —
            </Typography>
            <CustomDatePicker
              control={control}
              name="endDate"
              boxFieldWrapperProps={{
                sx: { flex: 1, minWidth: 0 },
              }}
              renderErrorMessage
            />
            <Button
              type="submit"
              size="small"
              startIcon={<SearchIcon />}
              sx={{
                minHeight: "40px",
                flexShrink: 0,
                width: { xs: "100%", sm: "auto" },
              }}
            >
              Terapkan
            </Button>
          </Stack>
        </Box>
      </Collapse>
    </Stack>
  );
}
