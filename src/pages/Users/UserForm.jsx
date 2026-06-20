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
import userApi from '../../api/userApi';
import { USER_TYPES } from '../../utils/enums';
import Loader from '../../components/Loader';

const UserForm = ({ isEdit = false }) => {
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
      mobile: '',
      email: '',
      userType: 'CUSTOMER',
      fname: '',
      lname: '',
    },
  });

  useEffect(() => {
    if (isEdit && id) {
      userApi.getByUserId(id)
        .then((data) => {
          reset({
            mobile: data.mobileNo || '',
            email: data.email || '',
            userType: data.userType || 'CUSTOMER',
            fname: data.fname || '',
            lname: data.lname || '',
          });
        })
        .catch(() => navigate('/users'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isEdit, id, reset, navigate]);

  const onSubmit = async (data) => {
    if (isEdit) {
      toast.info('Update API is not available in the backend. User details are read-only.');
      return;
    }

    setSubmitting(true);
    try {
      await userApi.create(data);
      toast.success('User created successfully');
      navigate('/users');
    } catch {
      // handled by interceptor
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader fullPage />;

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/users')} sx={{ mb: 2 }}>
        Back to Users
      </Button>

      <Typography variant="h4" fontWeight={700} gutterBottom>
        {isEdit ? 'Edit User' : 'Create User'}
      </Typography>

      {isEdit && (
        <Alert severity="info" sx={{ mb: 3 }}>
          The backend API does not support user updates. This form is read-only for viewing purposes.
        </Alert>
      )}

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Controller
                name="fname"
                control={control}
                rules={{ required: 'First name is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="First Name"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.fname}
                    helperText={errors.fname?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="lname"
                control={control}
                render={({ field }) => (
                  <TextField {...field} label="Last Name" fullWidth disabled={isEdit} />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="mobile"
                control={control}
                rules={{
                  required: 'Mobile number is required',
                  pattern: { value: /^\d{10}$/, message: 'Enter a valid 10-digit mobile number' },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Mobile Number"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.mobile}
                    helperText={errors.mobile?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="email"
                control={control}
                rules={{
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter a valid email address',
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Email"
                    fullWidth
                    type="email"
                    disabled={isEdit}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="userType"
                control={control}
                rules={{ required: 'User type is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="User Type"
                    fullWidth
                    required
                    disabled={isEdit}
                    error={!!errors.userType}
                    helperText={errors.userType?.message}
                  >
                    {USER_TYPES.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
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
                {submitting ? 'Creating...' : 'Create User'}
              </Button>
            )}
            <Button variant="outlined" onClick={() => navigate('/users')}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default UserForm;
