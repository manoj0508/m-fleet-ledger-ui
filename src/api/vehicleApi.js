import axiosClient from './axiosClient';
import { normalizeArray } from '../utils/helpers';

const BASE = '/api/v1/vehicles';

const vehicleApi = {
  getAll: () =>
    axiosClient.get(BASE).then((res) => normalizeArray(res.data)),

  getById: (vehicleId) =>
    axiosClient.get(BASE, { params: { vehicleId } }).then((res) => res.data),

  getByVehicleNo: (vehicleNo) =>
    axiosClient.get(BASE, { params: { vehicleNo } }).then((res) => normalizeArray(res.data)),

  create: (data) =>
    axiosClient.post(BASE, data).then((res) => res.data),

  delete: (vehicleId) =>
    axiosClient.delete(BASE, { params: { vehicleId } }).then((res) => res.data),
};

export default vehicleApi;
