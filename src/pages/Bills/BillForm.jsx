import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  MenuItem,
  Grid,
  Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { toast } from 'react-toastify';
import billApi from '../../api/billApi';
import tripApi from '../../api/tripApi';
import Loader from '../../components/Loader';

const BillForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [trips, setTrips] = useState([]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { tripId: '' },
  });

  useEffect(() => {
    tripApi.getAll()
      .then(setTrips)
      .finally(() => setLoading(false));
  }, []);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await billApi.create(Number(data.tripId));
      toast.success('Bill created successfully');
      navigate('/bills');
    } catch {
      // handled by interceptor
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader fullPage />;

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/bills')} sx={{ mb: 2 }}>
        Back to Bills
      </Button>

      <Typography variant="h4" fontWeight={700} gutterBottom>
        Create Bill
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Select a trip to generate a bill. The backend calculates tariff and total charges automatically.
      </Alert>

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3, maxWidth: 600 }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Controller
                name="tripId"
                control={control}
                rules={{ required: 'Trip is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Select Trip"
                    fullWidth
                    required
                    error={!!errors.tripId}
                    helperText={errors.tripId?.message}
                  >
                    {trips.map((trip) => (
                      <MenuItem key={trip.id} value={trip.id}>
                        {trip.tripId} — {trip.source} → {trip.destination} ({trip.journeyDate})
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button type="submit" variant="contained" disabled={submitting}>
              {submitting ? 'Creating...' : 'Generate Bill'}
            </Button>
            <Button variant="outlined" onClick={() => navigate('/bills')}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default BillForm;
