import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import ConnectivityDashboard from './pages/ConnectivityDashboard';

const Placeholder = ({ name }: { name: string }) => (
  <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
    <h2 className="text-xl font-bold text-white mb-2">{name}</h2>
    <p className="text-slate-400">The private connectivity engine is currently synchronizing multi-cloud routing tables. This module will be available shortly.</p>
  </div>
);

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<ConnectivityDashboard />} />
          <Route path="/map" element={<Placeholder name="Service Connection Map" />} />
          <Route path="/endpoints" element={<Placeholder name="Private Endpoint Inventory" />} />
          <Route path="/policies" element={<Placeholder name="Zero Trust Network Policies" />} />
          <Route path="/dns" element={<Placeholder name="Internal DNS Registry" />} />
          <Route path="/logs" element={<Placeholder name="Private Flow Logs" />} />
          <Route path="/zero-trust" element={<Placeholder name="Zero Trust Security Center" />} />
          <Route path="/cloud" element={<Placeholder name="Multi-Cloud Connectivity Bridge" />} />
          <Route path="/cost" element={<Placeholder name="Private Routing Cost Optimizer" />} />
          <Route path="/settings" element={<Placeholder name="Global Networking Settings" />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;
