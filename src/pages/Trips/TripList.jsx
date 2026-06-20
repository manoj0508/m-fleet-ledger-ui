import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import tripApi from '../../api/tripApi';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import { formatDate, formatTime } from '../../utils/helpers';

const TripList = () => {
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadTrips = useCallback(async () => {
    setLoading(true);
    try {
      const data = await tripApi.getAll();
      setTrips(data);
    } catch {
      setTrips([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await tripApi.delete(deleteTarget.id);
      toast.success('Trip deleted successfully');
      setDeleteTarget(null);
      loadTrips();
    } catch {
      // handled by interceptor
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'tripId', headerName: 'Trip Ref', flex: 1, minWidth: 180 },
    { field: 'source', headerName: 'Source', flex: 1, minWidth: 130 },
    { field: 'destination', headerName: 'Destination', flex: 1, minWidth: 130 },
    {
      field: 'journeyDate',
      headerName: 'Journey Date',
      width: 130,
      valueFormatter: (value) => formatDate(value),
    },
    {
      field: 'journeyStartTime',
      headerName: 'Start Time',
      width: 110,
      valueFormatter: (value) => formatTime(value),
    },
    {
      field: 'journeyEndTime',
      headerName: 'End Time',
      width: 110,
      valueFormatter: (value) => formatTime(value),
    },
    { field: 'distance', headerName: 'Distance (km)', width: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="View">
            <IconButton size="small" onClick={() => navigate(`/trips/${params.row.id}`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => navigate(`/trips/${params.row.id}/edit`)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={() => setDeleteTarget(params.row)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Trip Management
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/trips/new')}>
          Create Trip
        </Button>
      </Box>

      <DataTable
        rows={trips}
        columns={columns}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        getRowId={(row) => row.id}
        emptyTitle="No trips found"
        emptyDescription="Create your first trip to get started."
        emptyActionLabel="Create Trip"
        onEmptyAction={() => navigate('/trips/new')}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Trip"
        message={`Are you sure you want to delete trip "${deleteTarget?.tripId}"?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </Box>
  );
};

export default TripList;
