import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CustomTable, {
  createCustomTableEmptyStates,
  CustomFilterChip,
} from "@/components/custom-table";
import { BoxFlex, BoxFlexEnd, BoxFlexSpaceBetween } from "@/styled/CustomBox";
import { getSortDirection, removeSortByDirection } from "@/utils/table";
import PurchaseForm from "./components/purchase-form";
import usePurchasesPage from "./PurchasesPage.hooks";
import type { MRT_Row } from "material-react-table";
import { inventoryUnitLabels } from "@/constants/inventoryItem";
import { TypographyTab } from "@/styled/CustomTypography";
import { formatLocalDate } from "@/utils/dateTime";
import { PurchaseResponse } from "@/types/purchase";
import { StackDetailPanel } from "./PurchasesPage.styles";
import { currencyFormatter } from "@/utils/currency";
import {
  purchaseStatus,
  purchaseStatusColorMapping,
  purchaseStatusLabels,
  purchaseStatusOptions,
} from "@/constants/purchase";
import useAuthStore from "@/store/auth-store";
import { userOrganizationRole } from "@/constants/user";
import PageTitle from "@/components/page-title";
import ReportDate from "@/components/report-date";

export default function PurchasesPage() {
  const {
    columns,
    data,
    deletePurchase,
    editingPurchaseId,
    endDate,
    finalizePurchase,
    isFormOpen,
    isLoading,
    isError,
    refetch,
    search,
    status,
    sortBy,
    startDate,
    handleChangePage,
    handleChangeSearch,
    handleChangeSort,
    handleChangeStatus,
    handleClickAddForm,
    handleClickDelete,
    handleClickEditForm,
    handleClickFinalize,
    handleResetFilter,
    setEndDate,
    setIsFormOpen,
    setStartDate,
  } = usePurchasesPage();

  const organization = useAuthStore((state) => state.organization);
  const renderAddButton = () => (
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      onClick={handleClickAddForm}
      fullWidth
    >
      Tambah Pembelian
    </Button>
  );

  const tableEmptyStates = createCustomTableEmptyStates({
    itemName: "pembelian",
    search,
    onResetFilter: handleResetFilter,
    onRetry: refetch,
    emptyAction: renderAddButton(),
  });

  const renderRowActions = (row: MRT_Row<PurchaseResponse>) =>
    renderPurchaseActions(row.original);

  const renderPurchaseActions = (purchase: PurchaseResponse) => (
    <BoxFlexEnd>
      {purchase.status === purchaseStatus.DRAFT && (
        <>
          <Button
            color="success"
            size="small"
            startIcon={<CheckCircleIcon />}
            sx={{ marginRight: "4px" }}
            onClick={() => handleClickFinalize(purchase.id)}
            loading={
              finalizePurchase.isPending &&
              finalizePurchase.variables === purchase.id
            }
          >
            Finalize
          </Button>
          <Tooltip title="Edit pembelian">
            <IconButton
              aria-label={`Edit purchase ${purchase.invoiceNumber ?? purchase.id}`}
              onClick={() => handleClickEditForm(purchase.id)}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Hapus pembelian">
            <IconButton
              aria-label={`Delete purchase ${purchase.invoiceNumber ?? purchase.id}`}
              onClick={() => handleClickDelete(purchase.id)}
              color="error"
              loading={
                deletePurchase.isPending &&
                deletePurchase.variables === purchase.id
              }
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      )}
      {purchase.status === purchaseStatus.FINALIZED &&
        organization?.role === userOrganizationRole.OWNER && (
          <Tooltip title="Hapus pembelian">
            <IconButton
              aria-label={`Delete purchase ${purchase.invoiceNumber ?? purchase.id}`}
              onClick={() => handleClickDelete(purchase.id)}
              color="error"
              loading={
                deletePurchase.isPending &&
                deletePurchase.variables === purchase.id
              }
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        )}
    </BoxFlexEnd>
  );

  const renderDetailPanel = (row: MRT_Row<PurchaseResponse>) => (
    <StackDetailPanel spacing={2}>
      <Typography>Purchase #{row.original.invoiceNumber}</Typography>

      <Box>
        <TypographyTab>{`Supplier\t: ${row.original.supplierName}`}</TypographyTab>
        <TypographyTab>{`Tanggal\t: ${formatLocalDate(row.original.purchasedAt)}`}</TypographyTab>
      </Box>

      <Box>
        <Grid container columnSpacing={2}>
          <Grid size={4}>
            <Typography>Stok</Typography>
          </Grid>
          <Grid size={2}>
            <BoxFlexEnd>
              <Typography>Jumlah</Typography>
            </BoxFlexEnd>
          </Grid>
          <Grid size={3}>
            <BoxFlexEnd>
              <Typography>Ukuran Kemasan</Typography>
            </BoxFlexEnd>
          </Grid>
          <Grid size={3}>
            <BoxFlexEnd>
              <Typography>Total Harga</Typography>
            </BoxFlexEnd>
          </Grid>
        </Grid>
        <Divider sx={{ marginTop: "4px", marginBottom: "8px" }} />
        <Grid container columnSpacing={2}>
          {row.original.purchaseItems.map((item) => (
            <>
              <Grid size={4}>
                <Typography>{item.inventoryItem.name}</Typography>
              </Grid>
              <Grid size={2}>
                <BoxFlexEnd>
                  <Typography>{item.quantity}</Typography>
                </BoxFlexEnd>
              </Grid>
              <Grid size={3}>
                <BoxFlexEnd>
                  <Typography>
                    {`${item.packageSize} ${inventoryUnitLabels[item.inventoryItem.unit]}`}
                  </Typography>
                </BoxFlexEnd>
              </Grid>
              <Grid size={3}>
                <BoxFlexEnd>
                  <Typography>
                    {currencyFormatter.format(item.totalCost)}
                  </Typography>
                </BoxFlexEnd>
              </Grid>
            </>
          ))}
        </Grid>
        <Divider sx={{ marginTop: "8px", marginBottom: "4px" }} />
        <BoxFlexSpaceBetween>
          <Typography sx={{ fontWeight: 700 }}>Total</Typography>
          <Typography>
            {currencyFormatter.format(
              row.original.purchaseItems.reduce(
                (total, item) => total + Number(item.totalCost),
                0,
              ),
            )}
          </Typography>
        </BoxFlexSpaceBetween>
      </Box>
    </StackDetailPanel>
  );

  const renderMobileCard = (purchase: PurchaseResponse) => {
    const totalCost = purchase.purchaseItems.reduce(
      (total, item) => total + Number(item.totalCost),
      0,
    );

    return (
      <Card variant="outlined" sx={{ borderWidth: "1px" }}>
        <CardContent sx={{ padding: "16px !important" }}>
          <BoxFlexSpaceBetween sx={{ alignItems: "flex-start", gap: 1 }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 600 }}>
                {`#${purchase.invoiceNumber}`}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {purchase.supplierName}
              </Typography>
            </Box>
            <Chip
              label={purchaseStatusLabels[purchase.status]}
              size="small"
              color={purchaseStatusColorMapping[purchase.status]}
            />
          </BoxFlexSpaceBetween>

          <Box sx={{ mt: 1.5 }}>
            <Typography variant="body2">
              Tanggal: {formatLocalDate(purchase.purchasedAt)}
            </Typography>
          </Box>

          {purchase.purchaseItems.length > 0 && (
            <>
              <Divider sx={{ my: 1.5 }} />
              <Stack spacing={0.75}>
                {purchase.purchaseItems.map((item) => (
                  <Stack key={item.id}>
                    <BoxFlexSpaceBetween sx={{ gap: 1 }}>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {item.inventoryItem.name}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ flexShrink: 0 }}>
                        {currencyFormatter.format(Number(item.totalCost))}
                      </Typography>
                    </BoxFlexSpaceBetween>

                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary" }}
                    >
                      {`${item.quantity} × ${item.packageSize}${inventoryUnitLabels[item.inventoryItem.unit]}`}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </>
          )}

          <Divider sx={{ my: 1.5 }} />

          <BoxFlexSpaceBetween>
            <Typography variant="body2">Jumlah barang</Typography>
            <Typography variant="body2">
              {purchase.purchaseItems.length}
            </Typography>
          </BoxFlexSpaceBetween>
          <BoxFlexSpaceBetween>
            <Typography sx={{ fontWeight: 600 }}>Total</Typography>
            <Typography sx={{ fontWeight: 600 }}>
              {currencyFormatter.format(totalCost)}
            </Typography>
          </BoxFlexSpaceBetween>

          <Divider sx={{ my: 1.5 }} />

          {renderPurchaseActions(purchase)}
        </CardContent>
      </Card>
    );
  };

  return (
    <Box>
      <PurchaseForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onOpen={() => setIsFormOpen(true)}
        setIsFormOpen={setIsFormOpen}
        id={editingPurchaseId}
      />

      <Stack spacing={{ xs: 1, sm: 3 }} sx={{ overflow: "visible" }}>
        <PageTitle
          title="Belanja"
          subTitle="Mengelola seluruh pembelian stok inventory"
          addButton={renderAddButton()}
        />

        <Stack spacing={4}>
          <ReportDate
            endDate={endDate}
            startDate={startDate}
            setEndDate={setEndDate}
            setStartDate={setStartDate}
          />

          <CustomTable
            columns={columns}
            {...tableEmptyStates}
            renderMobileCard={renderMobileCard}
            data={data?.items ?? []}
            filterComponents={
              <BoxFlex>
                <CustomFilterChip
                  label="Status"
                  value={status}
                  options={[
                    { label: "Semua" },
                    ...purchaseStatusOptions.map((value) => ({
                      label: purchaseStatusLabels[value],
                      value,
                    })),
                  ]}
                  onChange={handleChangeStatus}
                />
              </BoxFlex>
            }
            hasActiveFilters={Boolean(search.trim() || status)}
            isLoading={isLoading}
            isError={isError}
            page={data?.pagination?.page}
            size={data?.pagination?.size}
            totalRows={data?.pagination?.total}
            totalPages={data?.pagination?.totalPages}
            handleChangePage={handleChangePage}
            initialState={{
              columnVisibility: { createdAt: false, updatedAt: false },
            }}
            sortBy={{
              direction: getSortDirection(sortBy),
              id: removeSortByDirection(sortBy),
            }}
            onSortChange={handleChangeSort}
            handleResetFilter={handleResetFilter}
            search={search}
            handleSearch={handleChangeSearch}
            enableRowActions
            columnRowActionsSize={220}
            renderRowActions={({ row }) => renderRowActions(row)}
            renderDetailPanel={({ row }) => renderDetailPanel(row)}
            searchPlaceholder="Cari berdasarkan supplier, nomor invoice, atau barang yang dibeli"
          />
        </Stack>
      </Stack>
    </Box>
  );
}
