import React, { useState, useEffect } from 'react';
import './Shipments.css';
import Modal from '../components/Modal';

import { statusTranslations } from '../translations';

function Shipments() {
  const [shipments, setShipments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetch('http://localhost:3001/shipments')
      .then(res => res.json())
      .then(data => setShipments(data));
  }, []);

  const handleAddShipment = (shipment) => {
    fetch('http://localhost:3001/shipments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(shipment),
    })
      .then(res => res.json())
      .then(newShipment => {
        setShipments([...shipments, newShipment]);
        setIsModalOpen(false);
      });
  };

  const handleUpdateShipment = (shipment) => {
    fetch(`http://localhost:3001/shipments/${shipment.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(shipment),
    })
      .then(res => res.json())
      .then(updatedShipment => {
        setShipments(shipments.map(s => s.id === shipment.id ? updatedShipment : s));
        setIsModalOpen(false);
        setSelectedShipment(null);
      });
  };

  const handleDeleteShipment = (id) => {
    fetch(`http://localhost:3001/shipments/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setShipments(shipments.filter(s => s.id !== id));
      });
  };

  const filteredShipments = shipments.filter(shipment => {
    if (statusFilter === 'All') {
      return true;
    }
    return shipment.status === statusFilter;
  });

  return (
    <div>
      <div className="shipments-header">
        <button className="add-btn" onClick={() => { setSelectedShipment(null); setIsModalOpen(true); }}>Agregar Envío</button>
        <div className="filter-container">
          <label htmlFor="status-filter">Filtrar por Estado:</label>
          <select id="status-filter" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="All">Todos</option>
            <option value="Pending">Pendiente</option>
            <option value="In Transit">En Tránsito</option>
            <option value="Delivered">Entregado</option>
          </select>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Origen</th>
            <th>Destino</th>
            <th>Carga</th>
            <th>Estado</th>
            <th>ETA</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredShipments.map(shipment => (
            <tr key={shipment.id}>
              <td>{shipment.id}</td>
              <td>{shipment.origin}</td>
              <td>{shipment.destination}</td>
              <td>{shipment.cargo}</td>
              <td>{statusTranslations[shipment.status] || shipment.status}</td>
              <td>{shipment.eta}</td>
              <td>
                <button onClick={() => { setSelectedShipment(shipment); setIsModalOpen(true); }}>Editar</button>
                <button onClick={() => handleDeleteShipment(shipment.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <Modal
          shipment={selectedShipment}
          onSave={selectedShipment ? handleUpdateShipment : handleAddShipment}
          onClose={() => { setIsModalOpen(false); setSelectedShipment(null); }}
        />
      )}
    </div>
  );
}

export default Shipments;
