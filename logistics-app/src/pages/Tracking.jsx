import React, { useState, useEffect } from 'react';
import './Tracking.css';
import { statusTranslations } from '../translations';

function Tracking() {
  const [shipments, setShipments] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [selectedShipment, setSelectedShipment] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/shipments')
      .then(res => res.json())
      .then(data => setShipments(data));
  }, []);

  const handleSearch = () => {
    const shipment = shipments.find(s => s.id.toLowerCase() === searchInput.toLowerCase());
    setSelectedShipment(shipment);
  };

  return (
    <div className="tracking-container">
      <div className="shipment-selector">
        <label htmlFor="shipment-search">Buscar por ID de Envío:</label>
        <input
          type="text"
          id="shipment-search"
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          placeholder="e.g., S001"
        />
        <button onClick={handleSearch}>Buscar</button>
      </div>
      <div className="tracking-main">
        {selectedShipment ? (
          <iframe
            width="100%"
            height="500"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${selectedShipment.longitude},${selectedShipment.latitude},${selectedShipment.longitude},${selectedShipment.latitude}&layer=mapnik&marker=${selectedShipment.latitude},${selectedShipment.longitude}`}
          ></iframe>
        ) : (
          <p>Seleccione un envío para ver su ubicación.</p>
        )}
        <div className="details-and-history">
          {selectedShipment && (
            <div className="shipment-details card">
              <h3>Detalles del Envío</h3>
              <p><strong>ID:</strong> {selectedShipment.id}</p>
              <p><strong>Origen:</strong> {selectedShipment.origin}</p>
              <p><strong>Destino:</strong> {selectedShipment.destination}</p>
              <p><strong>Carga:</strong> {selectedShipment.cargo}</p>
              <p><strong>Estado:</strong> {statusTranslations[selectedShipment.status] || selectedShipment.status}</p>
              <p><strong>ETA:</strong> {selectedShipment.eta}</p>
            </div>
          )}
          {selectedShipment && selectedShipment.history && (
            <div className="shipment-history card">
              <h3>Historial del Envío</h3>
              <ul>
                {selectedShipment.history.map((item, index) => (
                  <li key={index}>
                    <p><strong>{statusTranslations[item.status] || item.status}</strong></p>
                    <p>{item.location}</p>
                    <p className="date">{new Date(item.date).toLocaleDateString()}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tracking;
