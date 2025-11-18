import React, { useState } from "react";
import { useBookings } from "./useBookings";
import BookingListItem from "./BookingListItem";
import { cancelBooking } from "./bookingsSlice";
import { useAppDispatch } from "../../hooks/reduxHooks";
import { analyticsApi } from "../../api/analyticsApi";
import LoadingSpinner from "../../components/LoadingSpinner";
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Stack,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Analytics,
  Refresh,
  CalendarToday,
  Receipt,
  MeetingRoom,
  Schedule,
} from "@mui/icons-material";

export default function BookingsAdmin() {
  const { items } = useBookings();
  const dispatch = useAppDispatch();
  const [analytics, setAnalytics] = useState<any[]>([]);
  const [range, setRange] = useState({
    from: new Date().toISOString().slice(0, 10),
    to: new Date().toISOString().slice(0, 10),
  });
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const onCancel = async (id: string) => {
    setCancellingId(id);
    try {
      await dispatch<any>(cancelBooking(id)).unwrap();
      // Refresh list - consider using state update instead of page reload
      window.location.reload();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setCancellingId(null);
    }
  };

  const fetchAnalytics = async () => {
    setLoadingAnalytics(true);
    try {
      const res = await analyticsApi.get(range.from, range.to);
      setAnalytics(res);
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setLoadingAnalytics(false);
    }
  };

  const totalRevenue = analytics.reduce(
    (sum, item) => sum + item.totalRevenue,
    0
  );
  const totalHours = analytics.reduce((sum, item) => sum + item.totalHours, 0);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="700" gutterBottom>
          Bookings Administration
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Manage bookings and view analytics
        </Typography>
      </Box>

      {/* Analytics Section */}
      <Paper
        sx={{
          p: 3,
          mb: 4,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <Analytics sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h5" fontWeight="600">
            Revenue Analytics
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              type="date"
              label="From Date"
              value={range.from}
              onChange={(e) =>
                setRange((s) => ({ ...s, from: e.target.value }))
              }
              InputLabelProps={{ shrink: true }}
              sx={{
                "& .MuiInputBase-root": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
                "& .MuiFormLabel-root": { color: "white" },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              type="date"
              label="To Date"
              value={range.to}
              onChange={(e) => setRange((s) => ({ ...s, to: e.target.value }))}
              InputLabelProps={{ shrink: true }}
              sx={{
                "& .MuiInputBase-root": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
                "& .MuiFormLabel-root": { color: "white" },
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Button
              variant="contained"
              size="large"
              onClick={fetchAnalytics}
              startIcon={<Refresh />}
              sx={{
                backgroundColor: "white",
                color: "#667eea",
                fontWeight: "600",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
                height: "56px",
              }}
            >
              Generate Analytics Report
            </Button>
          </Grid>
        </Grid>

        {loadingAnalytics ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <LoadingSpinner />
          </Box>
        ) : analytics.length > 0 ? (
          <>
            {/* Summary Cards */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={4}>
                <Card
                  sx={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Receipt sx={{ fontSize: 40, mb: 1, opacity: 0.8 }} />
                    <Typography variant="h4" fontWeight="700">
                      ₹{totalRevenue.toLocaleString()}
                    </Typography>
                    <Typography variant="body2">Total Revenue</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card
                  sx={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Schedule sx={{ fontSize: 40, mb: 1, opacity: 0.8 }} />
                    <Typography variant="h4" fontWeight="700">
                      {totalHours}
                    </Typography>
                    <Typography variant="body2">Total Hours</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card
                  sx={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <MeetingRoom sx={{ fontSize: 40, mb: 1, opacity: 0.8 }} />
                    <Typography variant="h4" fontWeight="700">
                      {analytics.length}
                    </Typography>
                    <Typography variant="body2">Rooms Booked</Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Analytics Table */}
            <TableContainer
              component={Paper}
              sx={{ backgroundColor: "rgba(255,255,255,0.95)" }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "600", fontSize: "1rem" }}>
                      Room Name
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ fontWeight: "600", fontSize: "1rem" }}
                    >
                      Total Hours
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: "600", fontSize: "1rem" }}
                    >
                      Total Revenue
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {analytics.map((a) => (
                    <TableRow key={a.roomId} hover>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <MeetingRoom sx={{ mr: 1, color: "primary.main" }} />
                          <Typography fontWeight="500">{a.roomName}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={`${a.totalHours} hrs`}
                          color="primary"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Typography
                          variant="h6"
                          color="success.main"
                          fontWeight="600"
                        >
                          ₹{a.totalRevenue.toLocaleString()}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        ) : (
          <Alert
            severity="info"
            sx={{ backgroundColor: "rgba(255,255,255,0.9)" }}
          >
            Select a date range and generate analytics report to view revenue
            data.
          </Alert>
        )}
      </Paper>

      {/* Bookings List */}
      <Paper sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <CalendarToday sx={{ mr: 2, color: "primary.main" }} />
            <Typography variant="h5" fontWeight="600">
              All Bookings ({items.length})
            </Typography>
          </Box>
          <Tooltip title="Refresh bookings">
            <IconButton>
              <Refresh />
            </IconButton>
          </Tooltip>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {items.length === 0 ? (
          <Alert severity="info">
            No bookings found. Bookings will appear here once created.
          </Alert>
        ) : (
          <Stack spacing={2}>
            {items.map((b: any) => (
              <BookingListItem
                key={b._id}
                booking={b}
                onCancel={onCancel}
                cancelling={cancellingId === b._id}
              />
            ))}
          </Stack>
        )}
      </Paper>
    </Container>
  );
}
