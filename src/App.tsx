import React, { Suspense, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  useScrollTrigger,
  Slide,
  Chip,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  MeetingRoom,
  AdminPanelSettings,
  Home,
  EventAvailable,
  Person,
  ExitToApp,
  Settings,
  WorkspacePremium,
} from "@mui/icons-material";
import LoadingSpinner from "./components/LoadingSpinner";
import AppRoutes from "./routes/AppRoutes";

// Hide AppBar on scroll
function HideOnScroll(props: { children: React.ReactElement }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {props.children}
    </Slide>
  );
}

export default function App() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileAnchor(null);
  };

  const navigationItems = [
    { path: "/", label: "Rooms", icon: <MeetingRoom sx={{ mr: 1 }} /> },
    {
      path: "/admin",
      label: "Admin",
      icon: <AdminPanelSettings sx={{ mr: 1 }} />,
    },
    {
      path: "/my-bookings",
      label: "My Bookings",
      icon: <EventAvailable sx={{ mr: 1 }} />,
    },
  ];

  const profileMenuItems = [
    { label: "Profile", icon: <Person fontSize="small" /> },
    { label: "Settings", icon: <Settings fontSize="small" /> },
    { label: "Logout", icon: <ExitToApp fontSize="small" /> },
  ];

  // Drawer content for mobile
  const drawer = (
    <Box sx={{ width: 280, bgcolor: "background.paper", height: "100%" }}>
      <Box sx={{ p: 2, bgcolor: "primary.main", color: "white" }}>
        <Typography variant="h6" fontWeight="700">
          Workspace Booking
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Book your perfect meeting space
        </Typography>
      </Box>
      <List sx={{ p: 2 }}>
        {navigationItems.map((item) => (
          <ListItem
            key={item.path}
            component={Link}
            to={item.path}
            onClick={handleDrawerToggle}
            sx={{
              borderRadius: 2,
              mb: 1,
              backgroundColor:
                location.pathname === item.path
                  ? "primary.light"
                  : "transparent",
              color: location.pathname === item.path ? "white" : "text.primary",
              "&:hover": {
                backgroundColor: "primary.main",
                color: "white",
              },
            }}
          >
            {item.icon}
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <HideOnScroll>
        <AppBar
          position="fixed"
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Toolbar sx={{ minHeight: { xs: 64, md: 72 } }}>
            {/* Logo/Brand */}
            <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
              <WorkspacePremium sx={{ mr: 2, fontSize: 32 }} />
              <Typography
                variant="h5"
                component={Link}
                to="/"
                sx={{
                  fontWeight: 800,
                  textDecoration: "none",
                  color: "inherit",
                  "&:hover": { opacity: 0.9 },
                }}
              >
                Workspace
                <Typography
                  component="span"
                  variant="h5"
                  sx={{
                    fontWeight: 300,
                    background: "linear-gradient(45deg, #FFD700, #FFA500)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                    ml: 0.5,
                  }}
                >
                  Booking
                </Typography>
              </Typography>

              {/* Status Chip */}
              <Chip
                label="Live"
                size="small"
                color="success"
                variant="filled"
                sx={{
                  ml: 2,
                  height: 20,
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  "& .MuiChip-label": { px: 1 },
                }}
              />
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 1,
              }}
            >
              {navigationItems.map((item) => (
                <Button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  startIcon={React.cloneElement(item.icon, { sx: { mr: 0.5 } })}
                  sx={{
                    color: "white",
                    fontWeight: location.pathname === item.path ? 700 : 400,
                    backgroundColor:
                      location.pathname === item.path
                        ? "rgba(255,255,255,0.2)"
                        : "transparent",
                    borderRadius: 3,
                    px: 3,
                    py: 1,
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.15)",
                      transform: "translateY(-1px)",
                    },
                    transition: "all 0.2s ease-in-out",
                  }}
                >
                  {item.label}
                </Button>
              ))}

              {/* Profile Menu */}
              <IconButton
                onClick={handleProfileMenuOpen}
                sx={{
                  ml: 2,
                  backgroundColor: "rgba(255,255,255,0.1)",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.2)",
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: "rgba(255,255,255,0.2)",
                    fontSize: "1rem",
                    fontWeight: "bold",
                  }}
                >
                  U
                </Avatar>
              </IconButton>
            </Box>

            {/* Mobile menu button */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: "none" }, ml: 2 }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 280 },
        }}
      >
        {drawer}
      </Drawer>

      {/* Profile Menu */}
      <Menu
        anchorEl={profileAnchor}
        open={Boolean(profileAnchor)}
        onClose={handleProfileMenuClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 180,
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
          },
        }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="subtitle1" fontWeight="600">
            John Doe
          </Typography>
          <Typography variant="body2" color="text.secondary">
            john.doe@company.com
          </Typography>
        </Box>
        <Divider />
        {profileMenuItems.map((item, index) => (
          <MenuItem
            key={item.label}
            onClick={handleProfileMenuClose}
            sx={{
              borderRadius: 1,
              mx: 1,
              my: 0.5,
              "&:hover": {
                backgroundColor: "primary.light",
                color: "white",
              },
            }}
          >
            <Box sx={{ mr: 2, opacity: 0.8 }}>{item.icon}</Box>
            {item.label}
          </MenuItem>
        ))}
      </Menu>

      {/* Main Content */}
      <Toolbar
        sx={{ minHeight: { xs: "64px !important", md: "72px !important" } }}
      />
      <Container
        maxWidth="xl"
        sx={{
          py: 4,
          minHeight: "calc(100vh - 64px)",
        }}
      >
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/*" element={<AppRoutes />} />
          </Routes>
        </Suspense>
      </Container>
    </div>
  );
}
