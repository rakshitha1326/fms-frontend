import { useNavigate } from "react-router-dom";
import ChangePasswordDialog from "../components/ChangePasswordDialog";
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  IconButton,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ApartmentIcon from "@mui/icons-material/Apartment";
import SchoolIcon from "@mui/icons-material/School";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import PersonIcon from "@mui/icons-material/Person";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import LockResetIcon from "@mui/icons-material/LockReset";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 240;

const Dashboard: React.FC = () => {
  // Hamburger Menu State
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChangePassword = () => {
    handleClose();
    setChangePasswordOpen(true);
};

  const handleSettings = () => {
    handleClose();
    alert("Settings Clicked");
  };

  const handleLogout = () => {
    handleClose();

    navigate("/");
};

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Header */}

      <AppBar
        position="fixed"
        sx={{
          zIndex: 1201,
          background: "linear-gradient(90deg,#1565C0,#0D47A1)",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Left */}

          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
            }}
          >
            FMS
          </Typography>

          {/* Center */}

          <Typography
            variant="h5"
            sx={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              fontWeight: "bold",
            }}
          >
            Dashboard
          </Typography>

          {/* Right */}

          <IconButton color="inherit" onClick={handleMenuClick}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Hamburger Dropdown */}

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem onClick={handleChangePassword}>
          <LockResetIcon sx={{ mr: 2 }} />
          Change Password
        </MenuItem>

        <MenuItem onClick={handleSettings}>
          <SettingsIcon sx={{ mr: 2 }} />
          Settings
        </MenuItem>

        <Divider />

        <MenuItem
  onClick={handleLogout}
  sx={{
    color: "error.main",
    "& .MuiSvgIcon-root": {
      color: "error.main",
    },
    "&:hover": {
      backgroundColor: "#ffebee",
    },
  }}
>
  <LogoutIcon sx={{ mr: 2 }} />
  Logout
</MenuItem>
      </Menu>

      {/* Sidebar */}

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,

          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            mt: "64px",
            backgroundColor: "#F8F9FA",
          },
        }}
      >
        <List>
          <ListItemButton>
            <ListItemIcon>
              <ApartmentIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Department" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <SchoolIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Faculty" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <AccountBalanceIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="College" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <PersonIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="User" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <AdminPanelSettingsIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Role" />
          </ListItemButton>
        </List>
      </Drawer>

      {/* Main Content */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: "64px",
          ml: `${drawerWidth}px`,
          backgroundColor: "#F4F6F8",
          minHeight: "100vh",
          p: 3,
        }}
      >
        {/* Empty workspace */}
      </Box>
      <ChangePasswordDialog
    open={changePasswordOpen}
    onClose={() => setChangePasswordOpen(false)}
/>
    </Box>
  );
};

export default Dashboard;