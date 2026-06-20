import { Box, CircularProgress } from '@mui/material';

const Loader = ({ fullPage = false, size = 40 }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      py: fullPage ? 12 : 4,
      minHeight: fullPage ? '50vh' : 'auto',
    }}
  >
    <CircularProgress size={size} />
  </Box>
);

export default Loader;
