import {
  Box,
  Button,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { PageTitleProps } from "./PageTitle.types";
import { BoxFlex, BoxFlexSpaceBetween } from "@/styled/CustomBox";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { useNavigate } from "react-router-dom";
import useMobileSidebarStore from "@/store/mobile-sidebar-store";

export default function PageTitle({
  title,
  subTitle,
  addButton,
  navigateTo,
  enableBackButton,
}: PageTitleProps) {
  const navigate = useNavigate();
  const toggleSidebar = useMobileSidebarStore((state) => state.toggle);
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down(600));

  const renderSubTitle = () => (
    <Typography variant="body2" color="text.secondary">
      {`(${subTitle})`}
    </Typography>
  );

  return (
    <Stack
      spacing={1}
      sx={{
        position: { xs: "sticky", sm: "static" },
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        backgroundColor: "background.default",
        padding: isMobile ? "16px 0px" : 0,
      }}
    >
      {(enableBackButton || navigateTo) && (
        <Box>
          <Button
            variant="text"
            size="small"
            startIcon={<ArrowBackIcon />}
            onClick={() => {
              if (navigateTo) navigate(navigateTo);
              else navigate(-1);
            }}
            sx={{ marginTop: { xs: "12px", md: "0px" }, marginLeft: "-8px" }}
          >
            Kembali
          </Button>
        </Box>
      )}
      <BoxFlexSpaceBetween
        sx={{
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          gap: { xs: "0px", sm: "16px" },
        }}
      >
        <BoxFlex sx={{ gap: "4px" }}>
          <IconButton
            aria-label="Buka navigasi"
            color="primary"
            onClick={toggleSidebar}
            sx={{ display: { xs: "inline-flex", sm: "none" }, ml: -1 }}
          >
            <MenuRoundedIcon />
          </IconButton>
          <Box>
            <Typography variant="h5">{title}</Typography>
            {!isMobile && renderSubTitle()}
          </Box>
        </BoxFlex>

        {isMobile && (
          <Box sx={{ marginBottom: "16px" }}>{renderSubTitle()}</Box>
        )}

        <Box
          sx={{
            position: isMobile ? "static" : "fixed",
            top: isMobile ? "auto" : "32px",
            right: isMobile ? "auto" : "24px",
            zIndex: (theme) => theme.zIndex.appBar,
          }}
        >
          {addButton}
        </Box>
      </BoxFlexSpaceBetween>
    </Stack>
  );
}
