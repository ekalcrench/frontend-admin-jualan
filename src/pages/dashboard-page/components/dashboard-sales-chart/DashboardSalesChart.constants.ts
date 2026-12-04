import { SalesTrendGroupBy } from "../../DashboardPage.types";

export const GROUP_OPTIONS: Array<{ value: SalesTrendGroupBy; label: string }> =
  [
    { value: "daily", label: "Harian" },
    { value: "weekly", label: "Mingguan" },
    { value: "monthly", label: "Bulanan" },
  ];
