import axiosClient from './axiosClient';
import tripApi from './tripApi';
import { downloadBlob } from '../utils/helpers';

const BASE = '/api/v1/bills';

const billApi = {
  getByTripId: (tripId) =>
    axiosClient.get(BASE, { params: { tripId } }).then((res) => res.data),

  getAll: async () => {
    const trips = await tripApi.getAll();
    const bills = await Promise.all(
      trips.map(async (trip) => {
        try {
          const bill = await billApi.getByTripId(trip.id);
          if (bill?.billId) {
            return {
              ...bill,
              tripRef: trip.tripId,
              source: trip.source,
              destination: trip.destination,
              journeyDate: trip.journeyDate,
            };
          }
          return null;
        } catch {
          return null;
        }
      }),
    );
    return bills.filter(Boolean);
  },

  create: (tripId) =>
    axiosClient.post(BASE, null, { params: { tripId } }).then((res) => res.data),

  delete: (billId) =>
    axiosClient.delete(BASE, { params: { billId } }).then((res) => res.data),

  generatePdf: (billId) =>
    axiosClient
      .get(`${BASE}/file/${billId}/pdf`)
      .then((res) => res.data),

  downloadPdf: async (billId) => {
    const response = await axiosClient.get(`${BASE}/${billId}/pdf`, {
      responseType: 'blob',
    });
    downloadBlob(response.data, `invoice-${billId}.pdf`);
    return response.data;
  },
};

export default billApi;
