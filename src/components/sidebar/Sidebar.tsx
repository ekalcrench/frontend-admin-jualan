import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import SidebarContent from "./components/sidebar-content";
import useMobileSidebarStore from "@/store/mobile-sidebar-store";

const drawerWidth = 240;

export default function Sidebar() {
  const mobileOpen = useMobileSidebarStore((state) => state.mobileOpen);
  const close = useMobileSidebarStore((state) => state.close);

  return (
    <Box
      component="nav"
      sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
    >
      {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={close}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
          },
        }}
        slotProps={{
          root: {
            keepMounted: true, // Better open performance on mobile.
          },
        }}
      >
        <SidebarContent onMenuItemClick={close} />
      </Drawer>

      {/* Permanent drawer for larger screens */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
          },
        }}
        open
      >
        <SidebarContent />
      </Drawer>
    </Box>
  );
}
