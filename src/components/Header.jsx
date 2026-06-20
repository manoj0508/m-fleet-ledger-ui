import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';

const Header = ({ onMenuClick, title = 'M Fleet Ledger' }) => (
  <AppBar
    position="sticky"
    elevation={0}
    sx={{
      bgcolor: 'background.paper',
      color: 'text.primary',
      borderBottom: 1,
      borderColor: 'divider',
    }}
  >
    <Toolbar>
      <IconButton
        edge="start"
        color="inherit"
        onClick={onMenuClick}
        sx={{ mr: 2, display: { md: 'none' } }}
      >
        <MenuIcon />
      </IconButton>
      <DirectionsCarFilledIcon color="primary" sx={{ mr: 1 }} />
      <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Fleet Management Admin
      </Typography>
    </Toolbar>
  </AppBar>
);

export default Header;
