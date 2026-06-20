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
import vehicleApi from '../../api/vehicleApi';
import { SEATING_CAPACITY, BODY_TYPES, VEHICLE_TYPES, formatEnumLabel } from '../../utils/enums';
import { getVehicleId } from '../../utils/helpers';
import Loader from '../../components/Loader';

const VehicleForm = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      vehicleNo: '',
      vehicleType: 'CAR',
      bodyType: 'HATCHBACK',
      seatingCapacity: 'FOUR',
    },
  });

  useEffect(() => {
    if (isEdit && id) {
      vehicleApi.getById(id)
        .then((data) => {
          reset({
            name: data.name || '',
            vehicleNo: data.vehicleNo || '',
            vehicleType: data.vehicleType || 'CAR',
            bodyType: data.bodyType || 'HATCHBACK',
            seatingCapacity: data.seatingCapacity || 'FOUR',
          });
        })
        .catch(() => navigate('/vehicles'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isEdit, id, reset, navigate]);

  const onSubmit = async (data) => {
    if (isEdit) {
      toast.info('Update API is not available in the backend. Vehicle details are read-only.');
      return;
    }

    setSubmitting(true);
    try {
      await vehicleApi.create(data);
      toast.success('Vehicle created successfully');
      navigate('/vehicles');
    } catch {
      // handled by interceptor
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader fullPage />;

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/vehicles')} sx={{ mb: 2 }}>
        Back to Vehicles
      </Button>

      <Typography variant="h4" fontWeight={700} gutterBottom>
        {isEdit ? 'Edit Vehicle' : 'Create Vehicle'}
      </Typography>

      {isEdit && (
        <Alert severity="info" sx={{ mb: 3 }}>
          The backend API does not support vehicle updates. This form is read-only for viewing purposes.
        </Alert>
      )}

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Controller
                name="name"
                control={control}
                rules={{ required: 'Vehicle name is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Name"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="vehicleNo"
                control={control}
                rules={{ required: 'Vehicle number is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Vehicle Number"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.vehicleNo}
                    helperText={errors.vehicleNo?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="vehicleType"
                control={control}
                rules={{ required: 'Vehicle type is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Vehicle Type"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.vehicleType}
                    helperText={errors.vehicleType?.message}
                  >
                    {VEHICLE_TYPES.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="bodyType"
                control={control}
                rules={{ required: 'Body type is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Body Type"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.bodyType}
                    helperText={errors.bodyType?.message}
                  >
                    {BODY_TYPES.map((type) => (
                      <MenuItem key={type} value={type}>
                        {formatEnumLabel(type)}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="seatingCapacity"
                control={control}
                rules={{ required: 'Seating capacity is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Seating Capacity"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.seatingCapacity}
                    helperText={errors.seatingCapacity?.message}
                  >
                    {SEATING_CAPACITY.map((cap) => (
                      <MenuItem key={cap} value={cap}>
                        {cap}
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
                {submitting ? 'Creating...' : 'Create Vehicle'}
              </Button>
            )}
            <Button variant="outlined" onClick={() => navigate('/vehicles')}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default VehicleForm;
