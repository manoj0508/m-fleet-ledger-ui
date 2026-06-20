import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Tooltip,
  TextField,
  InputAdornment,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import { toast } from 'react-toastify';
import userApi from '../../api/userApi';
import DataTable from '../../components/DataTable';
import ConfirmDialog from '../../components/ConfirmDialog';

const UserList = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadUsers = useCallback(async (searchQuery = '') => {
    setLoading(true);
    try {
      let data;
      if (searchQuery.trim()) {
        const isNumeric = /^\d+$/.test(searchQuery.trim());
        data = await userApi.search(
          isNumeric
            ? { userId: Number(searchQuery) }
            : { mobileNo: searchQuery.trim() },
        );
      } else {
        data = await userApi.getAllKnown();
      }
      setUsers(data);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSearch = () => {
    setTableSearch('');
    loadUsers(search);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await userApi.delete(deleteTarget.userId);
      toast.success('User deleted successfully');
      setDeleteTarget(null);
      loadUsers(search);
    } catch {
      // error handled by interceptor
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { field: 'userId', headerName: 'ID', width: 80 },
    { field: 'fname', headerName: 'First Name', flex: 1, minWidth: 150 },
    { field: 'mobileNo', headerName: 'Mobile', flex: 1, minWidth: 150 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="View">
            <IconButton size="small" onClick={() => navigate(`/users/${params.row.userId}`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => navigate(`/users/${params.row.userId}/edit`)}>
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
        <Box>
          <Typography variant="h4" fontWeight={700}>
            User Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Search by mobile number or user ID
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/users/new')}>
          Create User
        </Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, maxWidth: 500 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search by mobile or user ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
        <Button variant="outlined" onClick={handleSearch}>
          Search
        </Button>
        <Button variant="text" onClick={() => { setSearch(''); loadUsers(); }}>
          Reset
        </Button>
      </Box>

      <DataTable
        rows={users}
        columns={columns}
        loading={loading}
        searchValue={tableSearch}
        onSearchChange={setTableSearch}
        getRowId={(row) => row.userId}
        emptyTitle="No users found"
        emptyDescription="Create a new user or search by mobile number / user ID."
        emptyActionLabel="Create User"
        onEmptyAction={() => navigate('/users/new')}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete User"
        message={`Are you sure you want to delete user #${deleteTarget?.userId}?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </Box>
  );
};

export default UserList;
