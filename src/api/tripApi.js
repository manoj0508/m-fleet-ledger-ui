import axiosClient from './axiosClient';
import { normalizeArray } from '../utils/helpers';

const BASE = '/api/v1/trips';

const tripApi = {
  getAll: () =>
    axiosClient.get(BASE).then((res) => normalizeArray(res.data)),

  getById: (tripId) =>
    axiosClient.get(BASE, { params: { tripId } }).then((res) => {
      const data = res.data;
      if (typeof data === 'string') return null;
      return Array.isArray(data) ? data[0] : data;
    }),

  create: (data) =>
    axiosClient.post(BASE, data).then((res) => res.data),

  delete: (tripId) =>
    axiosClient.delete(BASE, { params: { tripId } }).then((res) => res.data),
};

export default tripApi;
