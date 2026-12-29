import { DefaultFilter } from "@/types/table";
import { SortDirection } from "@mui/material";

export const ascDirection: SortDirection = "asc";
export const descDirection: SortDirection = "desc";
export const defaultPage = 1;
export const defaultPageSize = 20;

export const defaultParameter: DefaultFilter = {
  page: 1,
  size: 20,
  sortBy: "-createdDate",
};

const today = new Date();

export const defaultStartDate = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate(),
).toISOString();

export const defaultEndDate = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate(),
  23,
  59,
  59,
  999,
).toISOString();
