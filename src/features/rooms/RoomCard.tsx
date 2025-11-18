import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  CardMedia,
  Tooltip,
} from "@mui/material";
import { Link } from "react-router-dom";
import {
  People,
  AccessTime,
  Wifi,
  Tv,
  Videocam,
  LocalCafe,
  TrendingUp,
  Info,
} from "@mui/icons-material";

export default function RoomCard({ room }: any) {
  // Mock amenities - you can replace this with actual room amenities data
  const amenities = [
    { icon: <Wifi fontSize="small" />, label: "WiFi" },
    { icon: <Tv fontSize="small" />, label: "TV" },
    { icon: <Videocam fontSize="small" />, label: "VC" },
    { icon: <LocalCafe fontSize="small" />, label: "Coffee" },
  ];

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Room Image */}
      <CardMedia
        component="img"
        height="140"
        image={
          room.image ||
          "https://img.freepik.com/free-photo/room-business-meeting_1098-19955.jpg?t=st=1763388574~exp=1763392174~hmac=0ec8b01362e89e0a1a64c0be66afaeb0c549ddf4a17a42ecfb067d8faf55689c&w=1480"
        }
        alt={room.name}
        sx={{ objectFit: "cover" }}
      />

      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        {/* Room Name and Pricing */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 1.5,
          }}
        >
          <Typography
            variant="h6"
            component="h2"
            fontWeight="600"
            sx={{ lineHeight: 1.2 }}
          >
            {room.name}
          </Typography>
          <Box sx={{ textAlign: "right" }}>
            <Chip
              label={`₹${room.baseHourlyRate}/hr`}
              color="primary"
              size="small"
              variant="filled"
            />
            <Tooltip title="Peak hours: 1.5x rate applied automatically">
              <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                <TrendingUp
                  sx={{ fontSize: 14, color: "warning.main", mr: 0.5 }}
                />
                <Typography variant="caption" color="text.secondary">
                  ₹{Math.round(room.baseHourlyRate * 1.5)} peak
                </Typography>
              </Box>
            </Tooltip>
          </Box>
        </Box>

        {/* Room Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, lineHeight: 1.4, fontSize: "0.875rem" }}
        >
          {room.description ||
            "Perfect for meetings, presentations, and collaborative sessions."}
        </Typography>

        {/* Capacity and Rate */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <People color="action" fontSize="small" />
            <Typography variant="body2" fontSize="0.875rem">
              Capacity: <strong>{room.capacity} people</strong>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AccessTime color="action" fontSize="small" />
            <Typography variant="body2" fontSize="0.875rem">
              Base Rate: <strong>₹{room.baseHourlyRate}/hour</strong>
            </Typography>
          </Box>
        </Box>

        {/* Peak Hours Info */}
        <Box
          sx={{
            mb: 2,
            p: 1,
            backgroundColor: "rgba(255, 152, 0, 0.08)",
            borderRadius: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
            <TrendingUp sx={{ fontSize: 16, color: "warning.main", mr: 0.5 }} />
            <Typography variant="caption" fontWeight="600" color="warning.dark">
              Peak Hour Pricing
            </Typography>
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ lineHeight: 1.3 }}
          >
            Mon-Fri: 10AM-1PM & 4PM-7PM • <strong>1.5x rate</strong>
          </Typography>
        </Box>

        {/* Amenities */}
        <Box sx={{ mt: "auto" }}>
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            gutterBottom
            fontWeight="500"
          >
            FEATURES:
          </Typography>
          <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
            {amenities.map((amenity, index) => (
              <Chip
                key={index}
                icon={amenity.icon}
                label={amenity.label}
                size="small"
                variant="outlined"
                sx={{ height: 24, fontSize: "0.7rem" }}
              />
            ))}
          </Box>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 2.5, pt: 0 }}>
        <Button
          component={Link}
          to={`/book/${room._id}`}
          variant="contained"
          fullWidth
          size="medium"
          sx={{
            py: 1,
            fontWeight: 600,
            borderRadius: 2,
            fontSize: "0.875rem",
          }}
        >
          Book This Room
        </Button>
      </CardActions>
    </Card>
  );
}
