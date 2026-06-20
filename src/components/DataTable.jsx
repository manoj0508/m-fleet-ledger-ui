import { useMemo } from 'react';
import { Box, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { DataGrid } from '@mui/x-data-grid';
import Loader from './Loader';
import EmptyState from './EmptyState';

const DataTable = ({
  rows,
  columns,
  loading = false,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  emptyTitle,
  emptyDescription,
  emptyActionLabel,
  onEmptyAction,
  pageSize = 10,
  getRowId,
}) => {
  const filteredRows = useMemo(() => {
    if (!searchValue.trim()) return rows;
    const query = searchValue.toLowerCase();
    return rows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? '').toLowerCase().includes(query),
      ),
    );
  }, [rows, searchValue]);

  if (loading) return <Loader />;

  return (
    <Box>
      {onSearchChange && (
        <TextField
          fullWidth
          size="small"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{ mb: 2, maxWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      )}

      {filteredRows.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={emptyActionLabel}
          onAction={onEmptyAction}
        />
      ) : (
        <DataGrid
          rows={filteredRows}
          columns={columns}
          getRowId={getRowId}
          initialState={{
            pagination: { paginationModel: { pageSize } },
          }}
          pageSizeOptions={[5, 10, 25, 50]}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            border: 'none',
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: 'grey.50',
            },
          }}
        />
      )}
    </Box>
  );
};

export default DataTable;
