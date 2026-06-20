import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  Divider,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DownloadIcon from '@mui/icons-material/Download';
import { toast } from 'react-toastify';
import billApi from '../../api/billApi';
import tripApi from '../../api/tripApi';
import Loader from '../../components/Loader';

const BillDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [bill, setBill] = useState(null);
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const trips = await tripApi.getAll();
        let foundBill = null;
        let foundTrip = null;

        for (const t of trips) {
          try {
            const b = await billApi.getByTripId(t.id);
            if (b?.billId && String(b.billId) === String(id)) {
              foundBill = b;
              foundTrip = t;
              break;
            }
          } catch {
            // continue searching
          }
        }

        if (foundBill) {
          setBill(foundBill);
          setTrip(foundTrip);
        } else {
          navigate('/bills');
        }
      } catch {
        navigate('/bills');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleGeneratePdf = async () => {
    setPdfLoading(true);
    try {
      await billApi.generatePdf(bill.billId);
      toast.success('Invoice PDF generated successfully');
    } catch {
      // handled by interceptor
    } finally {
      setPdfLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    setPdfLoading(true);
    try {
      await billApi.downloadPdf(bill.billId);
      toast.success('Invoice PDF downloaded');
    } catch {
      // handled by interceptor
    } finally {
      setPdfLoading(false);
    }
  };

  if (loading) return <Loader fullPage />;
  if (!bill) return null;

  const chargeFields = [
    { label: 'Bill ID', value: bill.billId },
    { label: 'Trip ID', value: bill.tripId },
    { label: 'Tariff Charge (Base)', value: bill.baseCharge != null ? `₹${bill.baseCharge}` : '—' },
    { label: 'Driver Charge', value: bill.driverCharge != null ? `₹${bill.driverCharge}` : '—' },
    { label: 'Toll', value: bill.toll != null ? `₹${bill.toll}` : '—' },
    { label: 'Parking', value: bill.parking != null ? `₹${bill.parking}` : '—' },
    { label: 'Total', value: bill.total != null ? `₹${bill.total}` : '—' },
  ];

  return (
    <Box>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/bills')} sx={{ mb: 2 }}>
        Back to Bills
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Bill Details
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<PictureAsPdfIcon />}
            onClick={handleGeneratePdf}
            disabled={pdfLoading}
          >
            Generate Invoice
          </Button>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={handleDownloadPdf}
            disabled={pdfLoading}
          >
            Download PDF
          </Button>
        </Box>
      </Box>

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Bill Information
        </Typography>
        <Grid container spacing={3}>
          {chargeFields.map((field) => (
            <Grid key={field.label} item xs={12} sm={6} md={4}>
              <Typography variant="caption" color="text.secondary">
                {field.label}
              </Typography>
              <Typography
                variant="body1"
                fontWeight={field.label === 'Total' ? 700 : 500}
                color={field.label === 'Total' ? 'primary.main' : 'text.primary'}
              >
                {field.value}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {trip && (
        <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Associated Trip
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Trip Reference</Typography>
              <Typography variant="body1">{trip.tripId}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Route</Typography>
              <Typography variant="body1">{trip.source} → {trip.destination}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Journey Date</Typography>
              <Typography variant="body1">{trip.journeyDate}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">Distance</Typography>
              <Typography variant="body1">{trip.distance} km</Typography>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Box>
  );
};

export default BillDetail;
