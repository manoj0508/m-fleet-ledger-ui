import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Chip,
  Divider,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import tripApi from '../../api/tripApi';
import { formatDate, formatTime } from '../../utils/helpers';
import Loader from '../../components/Loader';

const TripDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tripApi.getAll()
      .then((trips) => {
        const found = trips.find((t) => String(t.id) === String(id));
        if (found) {
          setTrip(found);
        } else {
          navigate('/trips');
        }
      })
      .catch(() => navigate('/trips'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <Loader fullPage />;
  if (!trip) return null;

  const tripFields = [
    { label: 'Trip ID', value: trip.id },
    { label: 'Trip Reference', value: trip.tripId },
    { label: 'Source', value: trip.source },
    { label: 'Destination', value: trip.destination },
    { label: 'Journey Date', value: formatDate(trip.journeyDate) },
    { label: 'Start Time', value: formatTime(trip.journeyStartTime) },
    { label: 'End Time', value: formatTime(trip.journeyEndTime) },
    { label: 'Distance', value: `${trip.distance} km` },
  ];

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/trips')} sx={{ mb: 2 }}>
        Back to Trips
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Trip Details
        </Typography>
        <Button
          variant="outlined"
          startIcon={<EditIcon />}
          onClick={() => navigate(`/trips/${id}/edit`)}
        >
          Edit
        </Button>
      </Box>

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Trip Information
        </Typography>
        <Grid container spacing={3}>
          {tripFields.map((field) => (
            <Grid key={field.label} item xs={12} sm={6} md={4}>
              <Typography variant="caption" color="text.secondary">
                {field.label}
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {field.value || '—'}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Vehicle
            </Typography>
            {trip.vehicle ? (
              <Box>
                <Typography variant="body1" fontWeight={500}>{trip.vehicle.name}</Typography>
                <Typography variant="body2" color="text.secondary">{trip.vehicle.vehicleNo}</Typography>
                <Chip label={trip.vehicle.vehicleType} size="small" sx={{ mt: 1 }} />
              </Box>
            ) : (
              <Typography color="text.secondary">—</Typography>
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Driver
            </Typography>
            {trip.driver ? (
              <Box>
                <Typography variant="body1" fontWeight={500}>{trip.driver.fname}</Typography>
                <Typography variant="body2" color="text.secondary">{trip.driver.mobileNo}</Typography>
              </Box>
            ) : (
              <Typography color="text.secondary">—</Typography>
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Customer
            </Typography>
            {trip.customer ? (
              <Box>
                <Typography variant="body1" fontWeight={500}>{trip.customer.fname}</Typography>
                <Typography variant="body2" color="text.secondary">{trip.customer.mobileNo}</Typography>
              </Box>
            ) : (
              <Typography color="text.secondary">—</Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TripDetail;
