import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiMapPin } from 'react-icons/fi';
import DoughnutChart from '../components/DoughnutChart';
import RecentActivity from '../components/RecentActivity';
import './Dashboard.css';

function Dashboard() {
  const [shipments, setShipments] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/shipments')
      .then(res => res.json())
      .then(data => setShipments(data));
  }, []);

  const getStatusCounts = () => {
    const counts = {
      Pending: 0,
      'In Transit': 0,
      Delivered: 0,
    };
    shipments.forEach(shipment => {
      if (counts[shipment.status] !== undefined) {
        counts[shipment.status]++;
      }
    });
    return counts;
  };

  return (
    <div>
      <div className="dashboard-grid">
        <div className="dashboard-main">
<div className="dashboard-summary">
            <div className="card">
              <h3>Total Envíos</h3>
              <p className="kpi-value">{shipments.length}</p>
            </div>
            <div className="card">
              <h3>En Tránsito</h3>
              <p className="kpi-value">{shipments.filter(s => s.status === 'In Transit').length}</p>
            </div>
            <div className="card">
              <h3>Entregados</h3>
              <p className="kpi-value">{shipments.filter(s => s.status === 'Delivered').length}</p>
            </div>
          </div>
          <RecentActivity shipments={shipments} />
        </div>
        <div className="chart-container card">
          <h3>Estado de los Envíos</h3>
          <DoughnutChart data={getStatusCounts()} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;