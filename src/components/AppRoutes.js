import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Leads from '../pages/Leads';
import Companies  from '../pages/Companies';
import{Deals} from '../pages/Deals';
import { Tickets } from '../pages/Tickets';
import NotFound from '../pages/NotFound';
import AppLayout from './AppLayout';
import RequireAuth from './RequireAuth';
import { useSelector } from 'react-redux';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ResetPassword from '../pages/ResetPassword';
import EditDeal from '../components/deals/EditDeal';
import TicketDetail from './tickets/TicketDetail';
import CompanyDetail from '../components/companies/CompanyDetail';
import LeadView from '../pages/LeadsPage/LeadView';
import { ToastContainer } from "react-toastify";

export default function AppRoutes() {
  const token = useSelector((state) => state.user.token);

  return (
    <>
     <ToastContainer position="top-right" autoClose={3000} />
    <Routes>
      <Route path="/login" element={token ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={token ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      <Route
        path="/*"
        element={
          <RequireAuth>
            <AppLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/leads" element={<Leads />} />
                <Route path="/leads/:id/:tab?" element={<LeadView />} />
                <Route path="/companies" element={<Companies />} />
                <Route path="/companies/:companyId" element={<CompanyDetail />} />
                <Route path="/deals" element={<Deals />} />
               <Route path="/deals/edit" element={<EditDeal />} />
                <Route path="/tickets" element={<Tickets />} />
                <Route path="/tickets/:id" element={<TicketDetail/>}/>
                <Route path="*" element={<NotFound />} />
                 
              </Routes>
            </AppLayout>
          </RequireAuth>
        }
      />
    </Routes>
    </>
  );
    
}
