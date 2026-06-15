import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import ResourceDirectory from './pages/ResourceDirectory';
import ResourceDetails from './pages/ResourceDetails';
import EmergencyHelplines from './pages/EmergencyHelplines';
import NoticeBoard from './pages/NoticeBoard';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontFamily: 'Inter, sans-serif', fontSize: '14px' },
          success: { duration: 3000 },
          error:   { duration: 4000 },
        }}
      />
      <Navbar />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/resources"     element={<ResourceDirectory />} />
        <Route path="/resources/:id" element={<ResourceDetails />} />
        <Route path="/emergency"     element={<EmergencyHelplines />} />
        <Route path="/notice-board"  element={<NoticeBoard />} />
        <Route path="/admin/login"   element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
