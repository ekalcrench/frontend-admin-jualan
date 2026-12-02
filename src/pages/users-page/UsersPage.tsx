import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import CustomAutocomplete from "@/components/custom-autocomplete";
import useUsersPage from "./UsersPage.hooks";
import CustomTable, {
  CustomFilterChip,
  createCustomTableEmptyStates,
} from "@/components/custom-table";
import { getSortDirection, removeSortByDirection } from "@/utils/table";
import { BoxFlex, BoxFlexEnd, BoxFlexSpaceBetween } from "@/styled/CustomBox";
import {
  userOrganizationRole,
  userOrganizationRoleLabels,
  userOrganizationRoleOptions,
  userOrganizationStatus,
  userOrganizationStatusColorMapping,
  userOrganizationStatusMapping,
  userOrganizationStatusOptions,
  userRole,
} from "@/constants/user";
import useAuthStore from "@/store/auth-store";
import AddIcon from "@mui/icons-material/Add";
import UserForm from "./components/user-form";
import PageTitle from "@/components/page-title";
import { OrganizationUserResponse } from "@/types/organizationUser";
import BlockIcon from "@mui/icons-material/Block";
import SwapHorizontalCircleOutlinedIcon from "@mui/icons-material/SwapHorizontalCircleOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";

export default function UsersPage() {
  const {
    activateOrganizationUser,
    approveOrganizationUser,
    columns,
    control,
    data,
    editingRoleId,
    editOrganizationUser,
    isLoading,
    isError,
    refetch,
    isFormOpen,
    role,
    search,
    sortBy,
    status,
    suspendOrganizationUser,
    getValues,
    handleChangePage,
    handleChangeRoleFilter,
    handleChangeSearch,
    handleChangeSort,
    handleChangeStatusFilter,
    handleClickActivate,
    handleClickApprove,
    handleClickChangeRole,
    handleClickSuspend,
    handleResetFilter,
    onSaveChangeRole,
    setEditingRoleId,
    setIsFormOpen,
  } = useUsersPage();

  const organization = useAuthStore((state) => state.organization);
  const userState = useAuthStore((state) => state.user);
  const renderRowActions = (user: OrganizationUserResponse) => (
    <BoxFlex sx={{ gap: "4px", flexWrap: "wrap" }}>
      {user.status === userOrganizationStatus.PENDING_APPROVAL &&
        organization?.role === userOrganizationRole.OWNER && (
          <Button
            size="small"
            color="success"
            startIcon={<CheckCircleIcon />}
            onClick={() => handleClickApprove(user.id)}
            loading={
              approveOrganizationUser.isPending &&
              approveOrganizationUser.variables === user.id
            }
          >
            Approve
          </Button>
        )}
      {user.status === userOrganizationStatus.SUSPENDED &&
        (organization?.role === userOrganizationRole.OWNER ||
          organization?.role === userOrganizationRole.ADMIN) && (
          <Button
            size="small"
            color="success"
            startIcon={<PlayArrowIcon />}
            onClick={() => handleClickActivate(user.id)}
            loading={
              activateOrganizationUser.isPending &&
              activateOrganizationUser.variables === user.id
            }
          >
            Activate
          </Button>
        )}
      {user.status === userOrganizationStatus.APPROVED &&
        userState?.role === userRole.SUPER_ADMIN && (
          <Button
            size="small"
            startIcon={<SwapHorizontalCircleOutlinedIcon />}
            onClick={() => handleClickChangeRole(user.id, user.role)}
          >
            Ganti Role
          </Button>
        )}
      {user.status === userOrganizationStatus.APPROVED &&
        (organization?.role === userOrganizationRole.OWNER ||
          organization?.role === userOrganizationRole.ADMIN) && (
          <Button
            size="small"
            color="error"
            startIcon={<BlockIcon />}
            onClick={() => handleClickSuspend(user.id)}
            loading={
              suspendOrganizationUser.isPending &&
              suspendOrganizationUser.variables === user.id
            }
          >
            Blokir
          </Button>
        )}
    </BoxFlex>
  );

  const renderSaveAndCancelChangeRole = (user: OrganizationUserResponse) => (
    <BoxFlex sx={{ gap: "4px" }}>
      <Button
        size="small"
        variant="contained"
        color="success"
        startIcon={<SaveIcon />}
        onClick={() => onSaveChangeRole(user.id, getValues("role"))}
        loading={
          editOrganizationUser.isPending &&
          editOrganizationUser.variables?.id === user.id
        }
      >
        Simpan
      </Button>
      <Button
        size="small"
        variant="contained"
        color="error"
        startIcon={<CloseIcon />}
        onClick={() => setEditingRoleId(null)}
      >
        Batal
      </Button>
    </BoxFlex>
  );

  const renderMobileCard = (user: OrganizationUserResponse) => (
    <Card variant="outlined" sx={{ borderWidth: "1px" }}>
      <CardContent sx={{ padding: "16px !important" }}>
        <BoxFlexSpaceBetween sx={{ gap: 1, alignItems: "flex-start" }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 600 }}>{user.name}</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {user.email}
            </Typography>
          </Box>
          <Chip
            label={userOrganizationStatusMapping[user.status]}
            color={userOrganizationStatusColorMapping[user.status]}
            size="small"
          />
        </BoxFlexSpaceBetween>

        <Box sx={{ mt: 1.5 }}>
          {user.id === editingRoleId ? (
            <CustomAutocomplete
              name="role"
              control={control}
              placeholder="Pilih role"
              autocompleteProps={{
                options: userOrganizationRoleOptions.map((role) => role.value),
                disableClearable: true,
                getOptionLabel: (option) =>
                  userOrganizationRoleOptions.find(
                    (role) => role.value === option,
                  )?.label ?? "",
              }}
              size="small"
            />
          ) : (
            <Typography variant="body2">
              Role: {userOrganizationRoleLabels[user.role]}
            </Typography>
          )}
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <BoxFlexEnd>
          {user.id === editingRoleId
            ? renderSaveAndCancelChangeRole(user)
            : renderRowActions(user)}
        </BoxFlexEnd>
      </CardContent>
    </Card>
  );

  const renderAddButton = () =>
    organization?.role === userOrganizationRole.ADMIN ||
    organization?.role === userOrganizationRole.OWNER ? (
      <Button
        startIcon={<AddIcon />}
        onClick={() => setIsFormOpen(true)}
        fullWidth
      >
        Tambah Pengguna
      </Button>
    ) : undefined;

  const tableEmptyStates = createCustomTableEmptyStates({
    itemName: "pengguna",
    search,
    onResetFilter: handleResetFilter,
    onRetry: refetch,
    emptyAction: renderAddButton(),
  });

  return (
    <Box>
      <UserForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onOpen={() => setIsFormOpen(true)}
        setIsFormOpen={setIsFormOpen}
        // id={editFormId}
      />

      <Stack spacing={{ xs: 1, sm: 3 }} sx={{ overflow: "visible" }}>
        <PageTitle
          title="Pengguna"
          subTitle={`Mengelola semua pengguna yang terdaftar di ${organization?.name ?? "UMKM"}`}
          addButton={renderAddButton()}
        />

        <CustomTable<OrganizationUserResponse>
          columns={columns}
          {...tableEmptyStates}
          renderMobileCard={renderMobileCard}
          data={data?.items ?? []}
          filterComponents={
            <BoxFlex sx={{ gap: 1 }}>
              <CustomFilterChip
                label="Role"
                value={role}
                options={[
                  { label: "Semua" },
                  ...userOrganizationRoleOptions.map((option) => ({
                    label: userOrganizationRoleLabels[option.value],
                    value: option.value,
                  })),
                ]}
                onChange={handleChangeRoleFilter}
              />
              <CustomFilterChip
                label="Status"
                value={status}
                options={[
                  { label: "Semua" },
                  ...userOrganizationStatusOptions.map((option) => ({
                    label: userOrganizationStatusMapping[option.value],
                    value: option.value,
                  })),
                ]}
                onChange={handleChangeStatusFilter}
              />
            </BoxFlex>
          }
          hasActiveFilters={Boolean(search.trim() || role || status)}
          isLoading={isLoading}
          isError={isError}
          page={data?.pagination?.page}
          size={data?.pagination?.size}
          totalRows={data?.pagination?.total}
          totalPages={data?.pagination?.totalPages}
          handleChangePage={handleChangePage}
          initialState={{
            columnVisibility: {
              approvedAt: false,
              approvedBy: false,
              createdAt: false,
              updatedAt: false,
              updatedBy: false,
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
          columnRowActionsSize={
            userState?.role === userRole.SUPER_ADMIN ? 250 : 140
          }
          enableRowActions={
            organization?.role === userOrganizationRole.MEMBER ? false : true
          }
          renderRowActions={({ row }) =>
            row.original.id === editingRoleId
              ? renderSaveAndCancelChangeRole(row.original)
              : renderRowActions(row.original)
          }
          searchPlaceholder="Cari berdasarkan Nama dan Email"
        />
      </Stack>
    </Box>
  );
}
