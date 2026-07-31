import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { NavLink } from "react-router-dom";

const drawerWidth = 240;

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <List>
        <ListItemButton component={NavLink} to="/dashboard">
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>

          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={NavLink} to="/orders">
          <ListItemIcon>
            <ShoppingCartIcon />
          </ListItemIcon>

          <ListItemText primary="Pedidos" />
        </ListItemButton>
        <ListItemButton component={NavLink} to="/orders/new">
          <ListItemIcon>
            <AddShoppingCartIcon />
          </ListItemIcon>

          <ListItemText primary="Novo Pedido" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}

export default Sidebar;
