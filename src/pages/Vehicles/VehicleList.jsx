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
import vehicleApi from '../../api/vehicleApi';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';
import { formatEnumLabel } from '../../utils/enums';
import { getVehicleId } from '../../utils/helpers';

const VehicleList = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadVehicles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await vehicleApi.getAll();
      setVehicles(data.map((v) => ({ ...v, id: getVehicleId(v) })));
    } catch {
      setVehicles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVehicles();
  }, [loadVehicles]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await vehicleApi.delete(getVehicleId(deleteTarget));
      toast.success('Vehicle deleted successfully');
      setDeleteTarget(null);
      loadVehicles();
    } catch {
      // handled by interceptor
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 150 },
    { field: 'vehicleNo', headerName: 'Vehicle Number', flex: 1, minWidth: 150 },
    { field: 'vehicleType', headerName: 'Vehicle Type', width: 130 },
    {
      field: 'bodyType',
      headerName: 'Body Type',
      width: 140,
      valueFormatter: (value) => formatEnumLabel(value),
    },
    { field: 'seatingCapacity', headerName: 'Seating', width: 110 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="View">
            <IconButton size="small" onClick={() => navigate(`/vehicles/${params.row.id}`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => navigate(`/vehicles/${params.row.id}/edit`)}>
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
          Vehicle Management
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/vehicles/new')}>
          Create Vehicle
        </Button>
      </Box>

      <DataTable
        rows={vehicles}
        columns={columns}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        getRowId={(row) => row.id}
        emptyTitle="No vehicles found"
        emptyDescription="Add your first vehicle to get started."
        emptyActionLabel="Create Vehicle"
        onEmptyAction={() => navigate('/vehicles/new')}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Vehicle"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </Box>
  );
};

export default VehicleList;
