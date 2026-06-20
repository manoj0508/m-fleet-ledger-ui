import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import userApi from '../../api/userApi';
import Loader from '../../components/Loader';

const UserDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userApi.getByUserId(id)
      .then(setUser)
      .catch(() => navigate('/users'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <Loader fullPage />;
  if (!user) return null;

  const fields = [
    { label: 'User ID', value: user.userId },
    { label: 'First Name', value: user.fname },
    { label: 'Last Name', value: user.lname },
    { label: 'Mobile Number', value: user.mobileNo },
    { label: 'Email', value: user.email },
    { label: 'User Type', value: user.userType },
  ];

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/users')} sx={{ mb: 2 }}>
        Back to Users
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          User Details
        </Typography>
        <Button
          variant="outlined"
          startIcon={<EditIcon />}
          onClick={() => navigate(`/users/${id}/edit`)}
        >
          Edit
        </Button>
      </Box>

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
        <Grid container spacing={3}>
          {fields.map((field) => (
            <Grid key={field.label} item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                {field.label}
              </Typography>
              <Typography variant="body1" fontWeight={500}>
                {field.value ? (
                  field.label === 'User Type' ? (
                    <Chip label={field.value} size="small" color="primary" variant="outlined" />
                  ) : (
                    field.value
                  )
                ) : (
                  '—'
                )}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
};

export default UserDetail;
