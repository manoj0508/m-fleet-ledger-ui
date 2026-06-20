import axiosClient from './axiosClient';
import { normalizeArray } from '../utils/helpers';
import tripApi from './tripApi';

const BASE = '/api/v1/users';

const userApi = {
  getByUserId: (userId) =>
    axiosClient.get(BASE, { params: { userId } }).then((res) => res.data),

  getByMobileNo: (mobileNo) =>
    axiosClient.get(BASE, { params: { mobileNo } }).then((res) => res.data),

  search: async ({ userId, mobileNo }) => {
    if (userId) {
      const data = await userApi.getByUserId(userId);
      return normalizeArray(data);
    }
    if (mobileNo) {
      const data = await userApi.getByMobileNo(mobileNo);
      return normalizeArray(data);
    }
    return [];
  },

  getAllKnown: async () => {
    const trips = await tripApi.getAll();
    const userMap = new Map();
    trips.forEach((trip) => {
      [trip.driver, trip.customer].forEach((user) => {
        if (user?.userId) userMap.set(user.userId, user);
      });
    });
    return Array.from(userMap.values());
  },

  create: (data) =>
    axiosClient.post(BASE, data).then((res) => res.data),

  delete: (userId) =>
    axiosClient.delete(BASE, { params: { userId } }).then((res) => res.data),
};

export default userApi;
