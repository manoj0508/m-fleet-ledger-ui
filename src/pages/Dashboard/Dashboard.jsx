import { useEffect, useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  Chip,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import RouteIcon from '@mui/icons-material/Route';
import ReceiptIcon from '@mui/icons-material/Receipt';
import userApi from '../../api/userApi';
import vehicleApi from '../../api/vehicleApi';
import tripApi from '../../api/tripApi';
import billApi from '../../api/billApi';
import Loader from '../../components/Loader';
import { formatDate, formatTime } from '../../utils/helpers';

const StatCard = ({ title, value, icon, color }) => (
  <Card elevation={0} sx={{ border: 1, borderColor: 'divider', height: '100%' }}>
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h4" fontWeight={700}>
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            p: 1.5,
            borderRadius: 2,
            bgcolor: `${color}.50`,
            color: `${color}.main`,
            display: 'flex',
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const RecentList = ({ title, items, renderItem }) => (
  <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 2, height: '100%' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>
      {title}
    </Typography>
    {items.length === 0 ? (
      <Typography variant="body2" color="text.secondary">
        No records available.
      </Typography>
    ) : (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {items.map(renderItem)}
      </Box>
    )}
  </Paper>
);

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ users: 0, vehicles: 0, trips: 0, bills: 0 });
  const [recentTrips, setRecentTrips] = useState([]);
  const [recentBills, setRecentBills] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [users, vehicles, trips, bills] = await Promise.all([
          userApi.getAllKnown(),
          vehicleApi.getAll(),
          tripApi.getAll(),
          billApi.getAll(),
        ]);

        setStats({
          users: users.length,
          vehicles: vehicles.length,
          trips: trips.length,
          bills: bills.length,
        });

        setRecentTrips(
          [...trips]
            .sort((a, b) => new Date(b.journeyDate) - new Date(a.journeyDate))
            .slice(0, 5),
        );

        setRecentBills(bills.slice(0, 5));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader fullPage />;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Overview of your fleet management system
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Users" value={stats.users} icon={<PeopleIcon />} color="primary" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Vehicles" value={stats.vehicles} icon={<DirectionsCarIcon />} color="success" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Trips" value={stats.trips} icon={<RouteIcon />} color="warning" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Bills" value={stats.bills} icon={<ReceiptIcon />} color="info" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <RecentList
            title="Recent Trips"
            items={recentTrips}
            renderItem={(trip) => (
              <Box
                key={trip.id}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: 'grey.50',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {trip.source} → {trip.destination}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatDate(trip.journeyDate)} · {formatTime(trip.journeyStartTime)} - {formatTime(trip.journeyEndTime)}
                  </Typography>
                </Box>
                <Chip label={`${trip.distance} km`} size="small" color="primary" variant="outlined" />
              </Box>
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <RecentList
            title="Recent Bills"
            items={recentBills}
            renderItem={(bill) => (
              <Box
                key={bill.billId}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: 'grey.50',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Bill #{bill.billId}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Trip ID: {bill.tripId}
                  </Typography>
                </Box>
                <Chip label={`₹${bill.total ?? 0}`} size="small" color="success" />
              </Box>
            )}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
