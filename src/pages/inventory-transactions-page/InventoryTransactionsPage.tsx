import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import CustomTable, {
  createCustomTableEmptyStates,
} from "@/components/custom-table";
import { getSortDirection, removeSortByDirection } from "@/utils/table";
import type { InventoryTransactionResponse } from "@/types/inventoryTransaction";
import useInventoryTransactionsPage from "./InventoryTransactionsPage.hooks";
import PageTitle from "@/components/page-title";
import {
  inventoryTransactionQuantity,
  inventoryTransactionTypeColors,
  inventoryTransactionTypeLabels,
} from "@/constants/inventoryTransaction";
import { currencyFormatter } from "@/utils/currency";
import { formatLocalDate } from "@/utils/dateTime";
import { BoxFlexSpaceBetween } from "@/styled/CustomBox";

export default function InventoryTransactionsPage() {
  const {
    columns,
    data,
    isLoading,
    isError,
    refetch,
    search,
    sortBy,
    handleChangePage,
    handleChangeSearch,
    handleChangeSort,
    handleResetFilter,
  } = useInventoryTransactionsPage();
  const tableEmptyStates = createCustomTableEmptyStates({
    itemName: "riwayat inventaris",
    search,
    onResetFilter: handleResetFilter,
    onRetry: refetch,
  });

  const renderMobileCard = (transaction: InventoryTransactionResponse) => (
    <Card variant="outlined" sx={{ borderWidth: "1px" }}>
      <CardContent sx={{ padding: "16px !important" }}>
        <BoxFlexSpaceBetween sx={{ gap: 1, alignItems: "flex-start" }}>
          <Typography sx={{ fontWeight: 600, minWidth: 0 }}>
            {transaction.inventoryItem.name}
          </Typography>
          <Chip
            label={inventoryTransactionTypeLabels[transaction.type]}
            color={inventoryTransactionTypeColors[transaction.type]}
            size="small"
          />
        </BoxFlexSpaceBetween>

        <Box sx={{ mt: 1.5 }}>
          <Typography variant="body2">
            Tanggal: {formatLocalDate(transaction.createdAt)}
          </Typography>
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Stack spacing={0.5}>
          {transaction.unitCost !== undefined && (
            <BoxFlexSpaceBetween sx={{ gap: 1 }}>
              <Typography variant="body2">Harga per satuan</Typography>
              <Typography variant="body2">
                {currencyFormatter.format(transaction.unitCost)}
              </Typography>
            </BoxFlexSpaceBetween>
          )}
          {transaction.totalCost !== undefined && (
            <BoxFlexSpaceBetween sx={{ gap: 1 }}>
              <Typography variant="body2">Total harga</Typography>
              <Typography variant="body2">
                {currencyFormatter.format(transaction.totalCost)}
              </Typography>
            </BoxFlexSpaceBetween>
          )}
        </Stack>

        <Divider sx={{ my: 1.5 }} />

        <BoxFlexSpaceBetween sx={{ gap: 1 }}>
          <Typography variant="body2">Jumlah</Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {inventoryTransactionQuantity(
              transaction.type,
              transaction.quantity,
              transaction.inventoryItem.unit,
            )}
          </Typography>
        </BoxFlexSpaceBetween>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Stack spacing={{ xs: 1, sm: 3 }} sx={{ overflow: "visible" }}>
        <PageTitle
          title="Riwayat Inventaris"
          subTitle="Melihat catatan perubahan stok barang, mulai dari barang masuk, barang keluar, hingga proses produksi"
        />

        <CustomTable<InventoryTransactionResponse>
          columns={columns}
          {...tableEmptyStates}
          renderMobileCard={renderMobileCard}
          data={data?.items ?? []}
          isLoading={isLoading}
          isError={isError}
          page={data?.pagination?.page}
          size={data?.pagination?.size}
          totalRows={data?.pagination?.total}
          totalPages={data?.pagination?.totalPages}
          handleChangePage={handleChangePage}
          initialState={{
            columnVisibility: {
              updatedAt: false,
            },
          }}
          sortBy={{
            direction: getSortDirection(sortBy),
            id: removeSortByDirection(sortBy),
          }}
          onSortChange={handleChangeSort}
          handleResetFilter={handleResetFilter}
          search={search}
          handleSearch={handleChangeSearch}
          searchPlaceholder="Cari berdasarkan nama barang atau jenis transaksi"
        />
      </Stack>
    </Box>
  );
}
