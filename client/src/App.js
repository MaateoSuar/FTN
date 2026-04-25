import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

import Login from './pages/Login';
import Home from './pages/Home';
import Competitions from './pages/Competitions';
import CompetitionDetail from './pages/CompetitionDetail';
import Rankings from './pages/Rankings';
import Records from './pages/Records';
import Swimmers from './pages/Swimmers';
import SwimmerDetail from './pages/SwimmerDetail';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="torneos" element={<Competitions />} />
            <Route path="torneos/:id" element={<CompetitionDetail />} />
            <Route path="ranking" element={<Rankings />} />
            <Route path="records" element={<Records />} />
            <Route path="nadadores" element={<Swimmers />} />
            <Route path="nadadores/:id" element={<SwimmerDetail />} />
            <Route path="clubes" element={<Clubs />} />
            <Route path="clubes/:id" element={<ClubDetail />} />
            
            <Route
              path="dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            
            <Route
              path="admin/*"
              element={
                <PrivateRoute roles={['admin']}>
                  <AdminPanel />
                </PrivateRoute>
              }
            />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
