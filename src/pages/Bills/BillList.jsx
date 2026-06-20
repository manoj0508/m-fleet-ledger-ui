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
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import billApi from '../../api/billApi';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';

const BillList = () => {
  const navigate = useNavigate();
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadBills = useCallback(async () => {
    setLoading(true);
    try {
      const data = await billApi.getAll();
      setBills(data);
    } catch {
      setBills([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBills();
  }, [loadBills]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await billApi.delete(deleteTarget.billId);
      toast.success('Bill deleted successfully');
      setDeleteTarget(null);
      loadBills();
    } catch {
      // handled by interceptor
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { field: 'billId', headerName: 'Bill ID', width: 100 },
    { field: 'tripId', headerName: 'Trip ID', width: 100 },
    { field: 'tripRef', headerName: 'Trip Ref', flex: 1, minWidth: 180 },
    {
      field: 'baseCharge',
      headerName: 'Tariff Charge',
      width: 130,
      valueFormatter: (value) => (value != null ? `₹${value}` : '—'),
    },
    {
      field: 'total',
      headerName: 'Total',
      width: 120,
      valueFormatter: (value) => (value != null ? `₹${value}` : '—'),
    },
    { field: 'source', headerName: 'Source', flex: 1, minWidth: 120 },
    { field: 'destination', headerName: 'Destination', flex: 1, minWidth: 120 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="View">
            <IconButton size="small" onClick={() => navigate(`/bills/${params.row.billId}`)}>
              <VisibilityIcon fontSize="small" />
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
          Bill Management
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/bills/new')}>
          Create Bill
        </Button>
      </Box>

      <DataTable
        rows={bills}
        columns={columns}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        getRowId={(row) => row.billId}
        emptyTitle="No bills found"
        emptyDescription="Generate a bill for a completed trip."
        emptyActionLabel="Create Bill"
        onEmptyAction={() => navigate('/bills/new')}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Bill"
        message={`Are you sure you want to delete bill #${deleteTarget?.billId}?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </Box>
  );
};

export default BillList;
