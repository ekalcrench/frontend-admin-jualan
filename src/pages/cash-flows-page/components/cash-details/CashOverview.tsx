import { Grid, Typography, Skeleton, useMediaQuery } from "@mui/material";
import useCashOverview from "./CashOverview.hooks";
import { currencyFormatter } from "@/utils/currency";
import { BoxFlex } from "@/styled/CustomBox";
import SavingsIcon from "@mui/icons-material/Savings";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { CashOverviewProps } from "./CashOverview.types";
import {
  calculatePercentageDifference,
  formatPercentageDifference,
} from "@/utils/generalUtils";
import { formatLocalDateOnly, getPreviousPeriodLabel } from "@/utils/dateTime";
import {
  CustomTrendingUpIcon,
  CustomTrendingDownIcon,
} from "@/styled/CustomIcon";
import { CardBalance, CardOverview } from "@/styled/CustomCard";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";

export default function CashOverview(props: CashOverviewProps) {
  const { data, dataCashFlow, isLoading, isLoadingCashFlow } =
    useCashOverview(props);

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const previousPeriodLabel = getPreviousPeriodLabel(
    props.startDate ?? "",
    props.endDate ?? "",
  );
  const cashInPercentage =
    dataCashFlow === undefined
      ? undefined
      : calculatePercentageDifference(
          dataCashFlow.cashIn,
          dataCashFlow.prevCashIn,
        );
  const cashOutPercentage =
    dataCashFlow === undefined
      ? undefined
      : calculatePercentageDifference(
          dataCashFlow.cashOut,
          dataCashFlow.prevCashOut,
        );

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 4, xl: 3 }}>
        <CardBalance>
          <BoxFlex sx={{ marginBottom: "12px", gap: "8px" }}>
            <AccountBalanceIcon fontSize="small" />
            <Typography>Saldo Kas</Typography>
          </BoxFlex>
          {isLoading ? (
            <Skeleton variant="rounded" width={160} height={32} />
          ) : (
            <Typography
              variant={"h5"}
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {data === undefined
                ? "-"
                : currencyFormatter.format(data?.balance ?? 0)}
            </Typography>
          )}
          {props.endDate && (
            <Typography
              variant="body2"
              sx={{
                marginTop: "4px",
              }}
            >
              {`Hingga ${formatLocalDateOnly(props.endDate)}`}
            </Typography>
          )}
        </CardBalance>
      </Grid>
      <Grid size={{ xs: 6, md: 4, xl: 3 }}>
        <CardOverview>
          <BoxFlex sx={{ marginBottom: "12px", gap: "8px" }}>
            <SavingsIcon color="info" fontSize="small" />
            <Typography>Kas Masuk</Typography>
          </BoxFlex>

          {isLoadingCashFlow ? (
            <Skeleton variant="rounded" width={160} height={32} />
          ) : (
            <Typography
              variant={isMobile ? "h6" : "h5"}
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {dataCashFlow === undefined
                ? "-"
                : currencyFormatter.format(dataCashFlow?.cashIn ?? 0)}
            </Typography>
          )}

          {props.startDate && props.endDate ? (
            isLoadingCashFlow ? (
              <Skeleton
                variant="rounded"
                width={160}
                height={16}
                sx={{ marginTop: "4px" }}
              />
            ) : dataCashFlow === undefined ? null : (
              <Typography
                variant="body2"
                sx={{
                  marginTop: "4px",
                  color:
                    cashInPercentage! > 0
                      ? "success.main"
                      : cashInPercentage! < 0
                        ? "error.main"
                        : "inherit",
                }}
              >
                {cashInPercentage! > 0 ? (
                  <CustomTrendingUpIcon />
                ) : cashInPercentage! < 0 ? (
                  <CustomTrendingDownIcon />
                ) : null}
                {formatPercentageDifference(cashInPercentage!)}{" "}
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ color: "text.secondary" }}
                >
                  vs {previousPeriodLabel}
                </Typography>
              </Typography>
            )
          ) : null}
        </CardOverview>
      </Grid>
      <Grid size={{ xs: 6, md: 4, xl: 3 }}>
        <CardOverview>
          <BoxFlex sx={{ marginBottom: "12px", gap: "8px" }}>
            <ShoppingBasketIcon color="info" fontSize="small" />
            <Typography>Kas Keluar</Typography>
          </BoxFlex>

          {isLoadingCashFlow ? (
            <Skeleton variant="rounded" width={160} height={32} />
          ) : (
            <Typography
              variant={isMobile ? "h6" : "h5"}
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {dataCashFlow === undefined
                ? "-"
                : currencyFormatter.format(dataCashFlow?.cashOut ?? 0)}
            </Typography>
          )}

          {props.startDate && props.endDate ? (
            isLoadingCashFlow ? (
              <Skeleton
                variant="rounded"
                width={160}
                height={16}
                sx={{ marginTop: "4px" }}
              />
            ) : dataCashFlow === undefined ? null : (
              <Typography
                variant="body2"
                sx={{
                  marginTop: "4px",
                  color:
                    cashOutPercentage! > 0
                      ? "success.main"
                      : cashOutPercentage! < 0
                        ? "error.main"
                        : "inherit",
                }}
              >
                {cashOutPercentage! > 0 ? (
                  <CustomTrendingUpIcon />
                ) : cashOutPercentage! < 0 ? (
                  <CustomTrendingDownIcon />
                ) : null}
                {formatPercentageDifference(cashOutPercentage!)}{" "}
                <Typography
                  component="span"
                  variant="body2"
                  sx={{ color: "text.secondary" }}
                >
                  vs {previousPeriodLabel}
                </Typography>
              </Typography>
            )
          ) : null}
        </CardOverview>
      </Grid>
    </Grid>
  );
}
