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
import vehicleApi from '../../api/vehicleApi';
import { formatEnumLabel } from '../../utils/enums';
import Loader from '../../components/Loader';

const VehicleDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    vehicleApi.getById(id)
      .then(setVehicle)
      .catch(() => navigate('/vehicles'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <Loader fullPage />;
  if (!vehicle) return null;

  const fields = [
    { label: 'Vehicle ID', value: vehicle.Id ?? vehicle.id },
    { label: 'Name', value: vehicle.name },
    { label: 'Vehicle Number', value: vehicle.vehicleNo },
    { label: 'Vehicle Type', value: vehicle.vehicleType },
    { label: 'Body Type', value: formatEnumLabel(vehicle.bodyType) },
    { label: 'Seating Capacity', value: vehicle.seatingCapacity },
  ];

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/vehicles')} sx={{ mb: 2 }}>
        Back to Vehicles
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Vehicle Details
        </Typography>
        <Button
          variant="outlined"
          startIcon={<EditIcon />}
          onClick={() => navigate(`/vehicles/${id}/edit`)}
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
                  field.label === 'Vehicle Type' ? (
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

export default VehicleDetail;
