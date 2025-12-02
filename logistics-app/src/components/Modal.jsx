import React, { useState, useEffect } from 'react';
import './Modal.css';

function Modal({ shipment, onSave, onClose }) {
  const [formData, setFormData] = useState({
    id: '',
    origin: '',
    destination: '',
    cargo: '',
    status: 'Pending',
    eta: '',
  });

  useEffect(() => {
    if (shipment) {
      setFormData(shipment);
    } else {
      setFormData({
        id: `S${Date.now()}`,
        origin: '',
        destination: '',
        cargo: '',
        status: 'Pending',
        eta: '',
        createdAt: new Date().toISOString().split('T')[0],
      });
    }
  }, [shipment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{shipment ? 'Editar Envío' : 'Agregar Envío'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Origen</label>
            <input type="text" name="origin" value={formData.origin} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Destino</label>
            <input type="text" name="destination" value={formData.destination} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Carga</label>
            <input type="text" name="cargo" value={formData.cargo} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Estado</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Pending">Pendiente</option>
              <option value="In Transit">En Tránsito</option>
              <option value="Delivered">Entregado</option>
            </select>
          </div>
          <div className="form-group">
            <label>ETA</label>
            <input type="date" name="eta" value={formData.eta} onChange={handleChange} required />
          </div>
          <div className="form-actions">
            <button type="submit">Guardar</button>
            <button type="button" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
