import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [historial, setHistorial] = useState([]);

  const cargarDatos = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/historial');
      if(response.ok) {
        const data = await response.json();
        setHistorial(data.reverse());
      }
    } catch (error) {
      console.error("Error conexión:", error);
    }
  };

  const borrarHistorial = async () => {
    if (window.confirm("Confirmar acción: \n¿Resetear base de datos de eventos?")) {
      try {
        await fetch('http://localhost:3000/api/historial', { method: 'DELETE' });
        setHistorial([]);
      } catch (error) { console.error(error); }
    }
  };

  useEffect(() => {
    cargarDatos();
    const intervalo = setInterval(cargarDatos, 2000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>Monitor de Seguridad Industrial</h1>
          <span className="subtitle">Sistema ID: PIURA-FAC-01 / <span className="status-indicator"></span>En línea</span>
        </div>
        <button onClick={borrarHistorial} className="btn-delete">
          Resetear Logs
        </button>
      </div>
      
      <div className="stats-grid">
        <div className="card">
          <h3>Eventos Totales (Turno)</h3>
          <p className="big-number">{historial.length}</p>
        </div>
        <div className="card">
          <h3>Última Detección</h3>
          <p style={{fontSize: '1.2rem', fontWeight: 'bold'}}>
            {historial.length > 0 ? historial[0].timestamp : "--:--:--"}
          </p>
        </div>
        <div className="card">
          <h3>Estado del Sensor</h3>
          <p style={{color: '#27ae60', fontWeight:'bold'}}>ACTIVO / NORMAL</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Evento Detectado</th>
              <th>Nivel de Confianza</th>
              <th>Sensor ID</th>
            </tr>
          </thead>
          <tbody>
            {historial.map((item, index) => (
              <tr key={index} className={item.confianza > 0.75 ? 'alert-high' : ''}>
                <td>{item.timestamp}</td>
                <td>{item.evento}</td>
                <td style={{display:'flex', alignItems:'center', gap:'10px'}}>
                  <span>{(item.confianza * 100).toFixed(0)}%</span>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{width: `${item.confianza * 100}%`}}
                    ></div>
                  </div>
                </td>
                <td>{item.ubicacion}</td>
              </tr>
            ))}
            {historial.length === 0 && (
              <tr>
                <td colSpan="4" style={{textAlign: "center", padding: "30px", color: "#666"}}>
                  Sin registros de actividad reciente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App