import React from 'react';
import './RecentActivity.css';

function RecentActivity({ shipments }) {
  const sortedShipments = [...shipments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const recentShipments = sortedShipments.slice(0, 5);

  return (
    <div className="recent-activity-container card">
      <h3>Actividad Reciente</h3>
      <ul>
        {recentShipments.map(shipment => (
          <li key={shipment.id}>
            <p>
              <strong>Envío {shipment.id}</strong> creado.
            </p>
            <p className="date">{new Date(shipment.createdAt).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecentActivity;
