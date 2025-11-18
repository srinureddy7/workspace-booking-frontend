import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/reduxHooks";
import { createBooking } from "./bookingsSlice";
import { useAppDispatch } from "../../hooks/reduxHooks";
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Divider,
  Chip,
  Stack,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tooltip,
} from "@mui/material";
import {
  Person,
  Schedule,
  MeetingRoom,
  ArrowBack,
  CheckCircle,
  Receipt,
  Info,
  TrendingUp,
  TrendingDown,
  AccessTime,
} from "@mui/icons-material";
import dayjs from "dayjs";
import ErrorAlert from "../../components/ErrorAlert";

// Peak hours configuration
const PEAK_HOURS = {
  morning: { start: 10, end: 13 }, // 10 AM - 1 PM
  evening: { start: 16, end: 19 }, // 4 PM - 7 PM
  multiplier: 1.5,
};

export default function BookingForm() {
  const { roomId } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const room = useAppSelector((s) =>
    s.rooms.items.find((r: any) => r._id === roomId)
  );

  const [userName, setUserName] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  const minStart = useMemo(() => dayjs().format("YYYY-MM-DDTHH:mm"), []);

  // Calculate detailed pricing breakdown
  const calculateDetailedPricing = () => {
    if (!start || !end) return null;

    const startTime = dayjs(start);
    const endTime = dayjs(end);
    const durationHours = endTime.diff(startTime, "hour", true);

    let peakHours = 0;
    let offPeakHours = 0;
    let current = startTime;

    // Calculate peak and off-peak hours
    while (current.isBefore(endTime)) {
      const hour = current.hour();
      const day = current.day(); // 0 = Sunday, 1 = Monday, etc.

      const isWeekday = day >= 1 && day <= 5; // Monday to Friday
      const isPeakHour =
        isWeekday &&
        ((hour >= PEAK_HOURS.morning.start && hour < PEAK_HOURS.morning.end) ||
          (hour >= PEAK_HOURS.evening.start && hour < PEAK_HOURS.evening.end));

      if (isPeakHour) {
        peakHours += 1;
      } else {
        offPeakHours += 1;
      }

      current = current.add(1, "hour");
    }

    const peakRevenue = peakHours * room.baseHourlyRate * PEAK_HOURS.multiplier;
    const offPeakRevenue = offPeakHours * room.baseHourlyRate;
    const totalPrice = peakRevenue + offPeakRevenue;

    return {
      durationHours: Math.round(durationHours * 10) / 10,
      peakHours: Math.round(peakHours * 10) / 10,
      offPeakHours: Math.round(offPeakHours * 10) / 10,
      peakRevenue: Math.round(peakRevenue),
      offPeakRevenue: Math.round(offPeakRevenue),
      totalPrice: Math.round(totalPrice),
      startTime: startTime.format("ddd, MMM D, YYYY h:mm A"),
      endTime: endTime.format("ddd, MMM D, YYYY h:mm A"),
      isPeakTime: peakHours > 0,
    };
  };

  const pricingDetails = calculateDetailedPricing();

  const onSubmit = async () => {
    setError(undefined);
    if (!userName || !start || !end) {
      return setError("Please fill all fields");
    }

    if (dayjs(end).isBefore(dayjs(start))) {
      return setError("End time must be after start time");
    }

    try {
      setSubmitting(true);
      const payload = {
        roomId: room._id,
        userName,
        startTime: new Date(start).toISOString(),
        endTime: new Date(end).toISOString(),
      };
      await dispatch<any>(createBooking(payload)).unwrap();
      navigate("/admin");
    } catch (err: any) {
      setError(err.message || "Failed to create booking");
    } finally {
      setSubmitting(false);
    }
  };

  if (!room) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
      >
        <Alert severity="error" sx={{ maxWidth: 400 }}>
          Room not found
        </Alert>
      </Box>
    );
  }

  const steps = ["Room Details", "Booking Information", "Confirmation"];

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography variant="h4" component="h1" fontWeight="700" gutterBottom>
          Book Meeting Room
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Reserve {room.name} for your meeting
        </Typography>
      </Box>

      {/* Stepper */}
      <Stepper activeIndex={1} sx={{ mb: 6 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Grid container spacing={4}>
        {/* Booking Form */}
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 4 }}>
            <Typography
              variant="h5"
              fontWeight="600"
              gutterBottom
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Schedule sx={{ mr: 1 }} />
              Booking Details
            </Typography>

            <ErrorAlert message={error} />

            <Stack spacing={3} sx={{ mt: 3 }}>
              <TextField
                label="Your Full Name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                fullWidth
                required
                InputProps={{
                  startAdornment: (
                    <Person sx={{ mr: 1, color: "text.secondary" }} />
                  ),
                }}
                placeholder="Enter your name as it should appear on the booking"
              />

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Start Date & Time"
                    type="datetime-local"
                    inputProps={{ min: minStart }}
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                    fullWidth
                    required
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="End Date & Time"
                    type="datetime-local"
                    inputProps={{ min: start || minStart }}
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                    fullWidth
                    required
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>

              {pricingDetails && (
                <Alert
                  severity={pricingDetails.isPeakTime ? "warning" : "info"}
                  icon={<CheckCircle />}
                >
                  <Typography variant="body2" fontWeight="500">
                    Booking Duration: {pricingDetails.durationHours} hours
                  </Typography>
                  <Typography variant="body2">
                    {pricingDetails.startTime} to {pricingDetails.endTime}
                  </Typography>
                  {pricingDetails.isPeakTime && (
                    <Typography
                      variant="body2"
                      sx={{ mt: 0.5, fontWeight: 500 }}
                    >
                      ⚡ Includes peak hours - higher rates apply
                    </Typography>
                  )}
                </Alert>
              )}

              <Box sx={{ display: "flex", gap: 2, pt: 2 }}>
                <Button
                  variant="contained"
                  onClick={onSubmit}
                  disabled={submitting || !userName || !start || !end}
                  size="large"
                  startIcon={
                    submitting ? (
                      <CircularProgress size={20} />
                    ) : (
                      <CheckCircle />
                    )
                  }
                  sx={{ minWidth: 120, flex: 1 }}
                >
                  {submitting ? "Booking..." : "Confirm Booking"}
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate(-1)}
                  size="large"
                  startIcon={<ArrowBack />}
                >
                  Cancel
                </Button>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Room Summary & Pricing */}
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 4, position: "sticky", top: 24 }}>
            <Typography
              variant="h5"
              fontWeight="600"
              gutterBottom
              sx={{ display: "flex", alignItems: "center" }}
            >
              <MeetingRoom sx={{ mr: 1 }} />
              Room Summary
            </Typography>

            <Card variant="outlined" sx={{ mt: 2, mb: 3 }}>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 2,
                  }}
                >
                  <Typography variant="h6" fontWeight="600">
                    {room.name}
                  </Typography>
                  <Chip
                    label={`₹${room.baseHourlyRate}/hr`}
                    color="primary"
                    size="small"
                  />
                </Box>

                <Stack spacing={1} sx={{ mb: 2 }}>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Capacity:
                    </Typography>
                    <Typography variant="body2" fontWeight="500">
                      {room.capacity} people
                    </Typography>
                  </Box>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Base Rate:
                    </Typography>
                    <Typography variant="body2" fontWeight="500">
                      ₹{room.baseHourlyRate}/hour
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* Peak Hours Information */}
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  fontWeight="600"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center" }}
                >
                  <AccessTime sx={{ mr: 1 }} />
                  Pricing Information
                  <Tooltip title="Peak hours have 1.5x rates applied automatically">
                    <Info
                      sx={{ ml: 1, fontSize: 18, color: "text.secondary" }}
                    />
                  </Tooltip>
                </Typography>

                <Stack spacing={1}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Peak Hours:
                    </Typography>
                    <Chip
                      label="1.5x Rate"
                      color="warning"
                      size="small"
                      icon={<TrendingUp />}
                    />
                  </Box>
                  <Typography variant="body2" sx={{ pl: 1 }}>
                    • Mon-Fri: 10:00 AM - 1:00 PM
                  </Typography>
                  <Typography variant="body2" sx={{ pl: 1 }}>
                    • Mon-Fri: 4:00 PM - 7:00 PM
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 1,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Off-Peak Hours:
                    </Typography>
                    <Chip
                      label="1x Rate"
                      color="success"
                      size="small"
                      icon={<TrendingDown />}
                    />
                  </Box>
                  <Typography variant="body2" sx={{ pl: 1 }}>
                    • All other times
                  </Typography>
                </Stack>
              </CardContent>
            </Card>

            {pricingDetails && (
              <Box>
                <Typography
                  variant="h6"
                  fontWeight="600"
                  gutterBottom
                  sx={{ display: "flex", alignItems: "center" }}
                >
                  <Receipt sx={{ mr: 1 }} />
                  Booking Summary
                </Typography>

                <TableContainer>
                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell>
                          <Typography variant="body2">
                            Total Duration
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight="500">
                            {pricingDetails.durationHours} hours
                          </Typography>
                        </TableCell>
                      </TableRow>

                      {pricingDetails.peakHours > 0 && (
                        <TableRow>
                          <TableCell>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <TrendingUp
                                sx={{
                                  fontSize: 16,
                                  mr: 0.5,
                                  color: "warning.main",
                                }}
                              />
                              <Typography variant="body2">
                                Peak Hours
                              </Typography>
                            </Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {pricingDetails.peakHours} hrs × ₹
                              {room.baseHourlyRate} × 1.5
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight="500">
                              ₹{pricingDetails.peakRevenue}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}

                      {pricingDetails.offPeakHours > 0 && (
                        <TableRow>
                          <TableCell>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <TrendingDown
                                sx={{
                                  fontSize: 16,
                                  mr: 0.5,
                                  color: "success.main",
                                }}
                              />
                              <Typography variant="body2">
                                Off-Peak Hours
                              </Typography>
                            </Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {pricingDetails.offPeakHours} hrs × ₹
                              {room.baseHourlyRate}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight="500">
                              ₹{pricingDetails.offPeakRevenue}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}

                      <TableRow sx={{ borderTop: 1, borderColor: "divider" }}>
                        <TableCell>
                          <Typography variant="h6" color="primary.main">
                            Total Amount
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography
                            variant="h6"
                            color="primary.main"
                            fontWeight="700"
                          >
                            ₹{pricingDetails.totalPrice}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>

                {pricingDetails.isPeakTime && (
                  <Alert severity="info" sx={{ mt: 2 }}>
                    <Typography variant="body2">
                      💡 <strong>Tip:</strong> Consider off-peak hours for
                      better rates
                    </Typography>
                  </Alert>
                )}
              </Box>
            )}

            {/* Help Text */}
            {!pricingDetails && (
              <Alert severity="info" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  Fill in the booking details to see the total cost and pricing
                  breakdown.
                </Typography>
              </Alert>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
