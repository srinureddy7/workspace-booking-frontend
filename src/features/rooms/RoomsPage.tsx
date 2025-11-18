import React from "react";
import { useRooms } from "./useRooms";
import RoomCard from "./RoomCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorAlert from "../../components/ErrorAlert";
import {
  Container,
  Grid,
  Typography,
  Box,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  Alert,
} from "@mui/material";
import { Search, Sort, FilterList, Info } from "@mui/icons-material";

export default function RoomsPage() {
  const { rooms, status, error } = useRooms();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortBy, setSortBy] = React.useState("name");
  const [capacityFilter, setCapacityFilter] = React.useState("all");

  if (status === "loading") return <LoadingSpinner />;

  // Filter and sort rooms
  const filteredRooms = rooms
    .filter((room) =>
      room.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((room) =>
      capacityFilter === "all"
        ? true
        : room.capacity >= parseInt(capacityFilter)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "capacity":
          return b.capacity - a.capacity;
        case "rate":
          return a.baseHourlyRate - b.baseHourlyRate;
        default:
          return 0;
      }
    });

  const capacityOptions = [
    { value: "all", label: "All Capacities" },
    { value: "2", label: "2+ people" },
    { value: "5", label: "5+ people" },
    { value: "10", label: "10+ people" },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 6, textAlign: "center" }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 700,
            background: "linear-gradient(45deg, #1976d2, #00bcd4)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Meeting Rooms
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Find the perfect space for your next meeting or event
        </Typography>

        {/* Peak Hours Alert - Subtle and Compact */}
        <Alert
          severity="info"
          icon={<Info />}
          sx={{
            mb: 4,
            maxWidth: 600,
            mx: "auto",
            backgroundColor: "rgba(2, 136, 209, 0.08)",
            border: "1px solid rgba(2, 136, 209, 0.2)",
            borderRadius: 3,
            "& .MuiAlert-message": {
              padding: "4px 0",
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Typography variant="body2" fontWeight="500">
              Peak hours pricing:
            </Typography>
            <Chip
              label="10AM-1PM"
              size="small"
              variant="outlined"
              color="info"
            />
            <Chip
              label="4PM-7PM"
              size="small"
              variant="outlined"
              color="info"
            />
            <Typography variant="body2" color="text.secondary">
              (Mon-Fri • 1.5× rate)
            </Typography>
          </Box>
        </Alert>

        {/* Search and Filter Section */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "center",
            mb: 4,
          }}
        >
          <TextField
            placeholder="Search rooms..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ minWidth: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
            }}
          />

          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Sort fontSize="small" />
                Sort By
              </Box>
            </InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="capacity">Capacity</MenuItem>
              <MenuItem value="rate">Rate</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <FilterList fontSize="small" />
                Capacity
              </Box>
            </InputLabel>
            <Select
              value={capacityFilter}
              label="Capacity"
              onChange={(e) => setCapacityFilter(e.target.value)}
            >
              {capacityOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Results Info */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="body1" color="text.secondary">
            Showing {filteredRooms.length} of {rooms.length} rooms
          </Typography>
          {searchTerm && (
            <Stack direction="row" spacing={1}>
              <Chip
                label={`Search: "${searchTerm}"`}
                onDelete={() => setSearchTerm("")}
                size="small"
              />
              {capacityFilter !== "all" && (
                <Chip
                  label={`Capacity: ${capacityFilter}+ people`}
                  onDelete={() => setCapacityFilter("all")}
                  size="small"
                />
              )}
            </Stack>
          )}
        </Box>
      </Box>

      {/* Error Alert */}
      <ErrorAlert message={error} />

      {/* Rooms Grid - 3 cards per row */}
      <Grid container spacing={3}>
        {filteredRooms.map((room) => (
          <Grid item xs={12} md={4} key={room._id}>
            <RoomCard room={room} />
          </Grid>
        ))}
      </Grid>

      {/* Empty State */}
      {filteredRooms.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            color: "text.secondary",
          }}
        >
          <Typography variant="h6" gutterBottom>
            No rooms found
          </Typography>
          <Typography variant="body2">
            Try adjusting your search or filter criteria
          </Typography>
        </Box>
      )}
    </Container>
  );
}
