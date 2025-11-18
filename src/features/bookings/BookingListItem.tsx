import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Stack,
  Divider,
  Avatar,
  Grid,
} from "@mui/material";
import {
  Person,
  Schedule,
  Receipt,
  MeetingRoom,
  Cancel,
  People,
  AccessTime,
} from "@mui/icons-material";

export default function BookingListItem({
  booking,
  onCancel,
  cancelling,
}: any) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "success";
      case "CANCELLED":
        return "error";
      case "PENDING":
        return "warning";
      default:
        return "default";
    }
  };

  const formatDuration = (start: string, end: string) => {
    const startTime = new Date(start);
    const endTime = new Date(end);
    const durationMs = endTime.getTime() - startTime.getTime();
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes > 0 ? `${minutes}m` : ""}`;
  };

  // Calculate if booking includes peak hours
  const includesPeakHours = () => {
    const startTime = new Date(booking.startTime);
    const endTime = new Date(booking.endTime);
    const day = startTime.getDay(); // 0 = Sunday, 1 = Monday, etc.

    const isWeekday = day >= 1 && day <= 5; // Monday to Friday
    if (!isWeekday) return false;

    const startHour = startTime.getHours();
    const endHour = endTime.getHours();

    // Check if booking overlaps with peak hours (10-13 or 16-19)
    const overlapsMorningPeak = startHour < 13 && endHour > 10;
    const overlapsEveningPeak = startHour < 19 && endHour > 16;

    return overlapsMorningPeak || overlapsEveningPeak;
  };

  return (
    <Card
      sx={{
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          transform: "translateY(-1px)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Grid container spacing={2}>
          {/* Left Section - Booking & Room Info */}
          <Grid item xs={12} md={8}>
            <Stack spacing={2}>
              {/* Header with User, Room and Status */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      mr: 2,
                      bgcolor: "primary.main",
                    }}
                  >
                    <Person />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight="600">
                      {booking.userName}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 0.5,
                      }}
                    >
                      <MeetingRoom
                        sx={{ fontSize: 16, color: "primary.main" }}
                      />
                      <Typography
                        variant="body1"
                        fontWeight="500"
                        color="primary"
                      >
                        {booking.room?.name || "Meeting Room"}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Chip
                  label={booking.status}
                  color={getStatusColor(booking.status)}
                  variant={
                    booking.status === "CANCELLED" ? "outlined" : "filled"
                  }
                  size="small"
                />
              </Box>

              <Divider />

              {/* Room Details */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                <Box
                  sx={{ display: "flex", alignItems: "center", minWidth: 200 }}
                >
                  <MeetingRoom sx={{ mr: 1, color: "primary.main" }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Room Details
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 0.5,
                      }}
                    >
                      <People sx={{ fontSize: 16 }} />
                      <Typography variant="body2" fontWeight="500">
                        Capacity: {booking.room?.capacity || "N/A"} people
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 0.5,
                      }}
                    >
                      <AccessTime sx={{ fontSize: 16 }} />
                      <Typography variant="body2" fontWeight="500">
                        Base Rate: ₹{booking.room?.baseHourlyRate || "N/A"}/hr
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{ display: "flex", alignItems: "center", minWidth: 200 }}
                >
                  <Schedule sx={{ mr: 1, color: "primary.main" }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Date & Time
                    </Typography>
                    <Typography variant="body1" fontWeight="500">
                      {new Date(booking.startTime).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2">
                      {new Date(booking.startTime).toLocaleTimeString()} -{" "}
                      {new Date(booking.endTime).toLocaleTimeString()}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Receipt sx={{ mr: 1, color: "primary.main" }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Booking Details
                    </Typography>
                    <Typography variant="body1" fontWeight="500">
                      Duration:{" "}
                      {formatDuration(booking.startTime, booking.endTime)}
                    </Typography>
                    <Typography
                      variant="h6"
                      color="success.main"
                      fontWeight="600"
                    >
                      ₹{booking.totalPrice}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Peak Hours Indicator */}
              {includesPeakHours() && booking.status === "CONFIRMED" && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    p: 1,
                    backgroundColor: "rgba(255, 152, 0, 0.08)",
                    borderRadius: 1,
                    border: "1px solid rgba(255, 152, 0, 0.2)",
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      backgroundColor: "warning.main",
                      borderRadius: "50%",
                      mr: 1,
                    }}
                  />
                  <Typography
                    variant="caption"
                    fontWeight="500"
                    color="warning.dark"
                  >
                    Includes peak hours • 1.5x rate applied
                  </Typography>
                </Box>
              )}
            </Stack>
          </Grid>

          {/* Right Section - Actions */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                justifyContent: "center",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: 1,
              }}
            >
              {booking.status === "CONFIRMED" && (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => onCancel(booking._id)}
                  disabled={cancelling}
                  startIcon={<Cancel />}
                  size="large"
                  sx={{ minWidth: 120 }}
                >
                  {cancelling ? "Cancelling..." : "Cancel Booking"}
                </Button>
              )}

              {/* Additional booking info */}
              <Box sx={{ textAlign: { xs: "left", md: "right" } }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                >
                  Booking ID: {booking._id?.slice(-8)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Created:{" "}
                  {new Date(
                    booking.createdAt || booking.startTime
                  ).toLocaleDateString()}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
