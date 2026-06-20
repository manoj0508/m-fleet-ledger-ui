import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
import dayjs from 'dayjs';
import tripApi from '../../api/tripApi';
import vehicleApi from '../../api/vehicleApi';
import userApi from '../../api/userApi';
import { getVehicleId } from '../../utils/helpers';
import Loader from '../../components/Loader';

const TripForm = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [customers, setCustomers] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      source: '',
      destination: '',
      journeyDate: dayjs().format('DD-MM-YYYY'),
      journeyStartTime: '09:00',
      journeyEndTime: '18:00',
      distance: '',
      vehicleId: '',
      driverId: '',
      customerId: '',
    },
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [vehicleList, knownUsers, trips] = await Promise.all([
          vehicleApi.getAll(),
          userApi.getAllKnown(),
          tripApi.getAll(),
        ]);

        setVehicles(vehicleList);

        const userMap = new Map();
        knownUsers.forEach((u) => userMap.set(u.userId, u));
        trips.forEach((trip) => {
          if (trip.driver?.userId) userMap.set(trip.driver.userId, trip.driver);
          if (trip.customer?.userId) userMap.set(trip.customer.userId, trip.customer);
        });
        const allUsers = Array.from(userMap.values());
        setDrivers(allUsers);
        setCustomers(allUsers);

        if (isEdit && id) {
          const trip = trips.find((t) => String(t.id) === String(id));
          if (trip) {
            reset({
              source: trip.source || '',
              destination: trip.destination || '',
              journeyDate: trip.journeyDate ? dayjs(trip.journeyDate).format('YYYY-MM-DD') : '',
              journeyStartTime: trip.journeyStartTime?.slice(0, 5) || '',
              journeyEndTime: trip.journeyEndTime?.slice(0, 5) || '',
              distance: trip.distance || '',
              vehicleId: getVehicleId(trip.vehicle) || '',
              driverId: trip.driver?.userId || '',
              customerId: trip.customer?.userId || '',
            });
          } else {
            navigate('/trips');
          }
        }
      } catch {
        if (isEdit) navigate('/trips');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [isEdit, id, reset, navigate]);

  const onSubmit = async (data) => {
    if (isEdit) {
      toast.info('Update API is not available in the backend. Trip details are read-only.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...data,
        journeyDate: dayjs(data.journeyDate).format('DD-MM-YYYY'),
        distance: Number(data.distance),
        vehicleId: Number(data.vehicleId),
        driverId: Number(data.driverId),
        customerId: Number(data.customerId),
        journeyStartTime: dayjs(`1970-01-01 ${data.journeyStartTime}`, 'YYYY-MM-DD HH:mm').format('hh:mm A'),
        journeyEndTime: dayjs(`1970-01-01 ${data.journeyEndTime}`, 'YYYY-MM-DD HH:mm').format('hh:mm A'),
      };
      await tripApi.create(payload);
      toast.success('Trip created successfully');
      navigate('/trips');
    } catch {
      // handled by interceptor
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader fullPage />;

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/trips')} sx={{ mb: 2 }}>
        Back to Trips
      </Button>

      <Typography variant="h4" fontWeight={700} gutterBottom>
        {isEdit ? 'Edit Trip' : 'Create Trip'}
      </Typography>

      {isEdit && (
        <Alert severity="info" sx={{ mb: 3 }}>
          The backend API does not support trip updates. This form is read-only for viewing purposes.
        </Alert>
      )}

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Controller
                name="source"
                control={control}
                rules={{ required: 'Source is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Source"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.source}
                    helperText={errors.source?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="destination"
                control={control}
                rules={{ required: 'Destination is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Destination"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.destination}
                    helperText={errors.destination?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="journeyDate"
                control={control}
                rules={{ required: 'Journey date is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Journey Date"
                    type="date"
                    fullWidth
                    required
                    disabled={isEdit}
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.journeyDate}
                    helperText={errors.journeyDate?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Controller
                name="journeyStartTime"
                control={control}
                rules={{ required: 'Start time is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Start Time"
                    type="time"
                    fullWidth
                    required
                    disabled={isEdit}
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.journeyStartTime}
                    helperText={errors.journeyStartTime?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Controller
                name="journeyEndTime"
                control={control}
                rules={{ required: 'End time is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="End Time"
                    type="time"
                    fullWidth
                    required
                    disabled={isEdit}
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.journeyEndTime}
                    helperText={errors.journeyEndTime?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="distance"
                control={control}
                rules={{
                  required: 'Distance is required',
                  min: { value: 1, message: 'Distance must be at least 1 km' },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Distance (km)"
                    type="number"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.distance}
                    helperText={errors.distance?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="vehicleId"
                control={control}
                rules={{ required: 'Vehicle is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Vehicle"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.vehicleId}
                    helperText={errors.vehicleId?.message}
                  >
                    {vehicles.map((v) => (
                      <MenuItem key={getVehicleId(v)} value={getVehicleId(v)}>
                        {v.name} ({v.vehicleNo})
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="driverId"
                control={control}
                rules={{ required: 'Driver is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Driver"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.driverId}
                    helperText={errors.driverId?.message}
                  >
                    {drivers.map((d) => (
                      <MenuItem key={d.userId} value={d.userId}>
                        {d.fname || 'Unknown'} ({d.mobileNo})
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="customerId"
                control={control}
                rules={{ required: 'Customer is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Customer"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.customerId}
                    helperText={errors.customerId?.message}
                  >
                    {customers.map((c) => (
                      <MenuItem key={c.userId} value={c.userId}>
                        {c.fname || 'Unknown'} ({c.mobileNo})
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            {!isEdit && (
              <Button type="submit" variant="contained" disabled={submitting}>
                {submitting ? 'Creating...' : 'Create Trip'}
              </Button>
            )}
            <Button variant="outlined" onClick={() => navigate('/trips')}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default TripForm;
