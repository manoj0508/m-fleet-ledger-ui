import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
import UserList from '../pages/Users/UserList';
import UserForm from '../pages/Users/UserForm';
import UserDetail from '../pages/Users/UserDetail';
import VehicleList from '../pages/Vehicles/VehicleList';
import VehicleForm from '../pages/Vehicles/VehicleForm';
import VehicleDetail from '../pages/Vehicles/VehicleDetail';
import TripList from '../pages/Trips/TripList';
import TripForm from '../pages/Trips/TripForm';
import TripDetail from '../pages/Trips/TripDetail';
import BillList from '../pages/Bills/BillList';
import BillForm from '../pages/Bills/BillForm';
import BillDetail from '../pages/Bills/BillDetail';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Dashboard />} />

      <Route path="users">
        <Route index element={<UserList />} />
        <Route path="new" element={<UserForm />} />
        <Route path=":id" element={<UserDetail />} />
        <Route path=":id/edit" element={<UserForm isEdit />} />
      </Route>

      <Route path="vehicles">
        <Route index element={<VehicleList />} />
        <Route path="new" element={<VehicleForm />} />
        <Route path=":id" element={<VehicleDetail />} />
        <Route path=":id/edit" element={<VehicleForm isEdit />} />
      </Route>

      <Route path="trips">
        <Route index element={<TripList />} />
        <Route path="new" element={<TripForm />} />
        <Route path=":id" element={<TripDetail />} />
        <Route path=":id/edit" element={<TripForm isEdit />} />
      </Route>

      <Route path="bills">
        <Route index element={<BillList />} />
        <Route path="new" element={<BillForm />} />
        <Route path=":id" element={<BillDetail />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export default AppRoutes;
