import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import { FaFileUpload, FaEye, FaTrashAlt, FaCheckCircle } from 'react-icons/fa';

const FileUploader = ({ onFileLoaded }) => {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [empleadosPreview, setEmpleadosPreview] = useState([]);
  const [archivoNombre, setArchivoNombre] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // Leer la primera hoja
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        // Convertir a JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // Procesar los datos
        const empleados = jsonData.map((row, index) => ({
          id: index + 1,
          nombreApellido: row['Nombre y Apellido'] || row['Nombre'] || '',
          dni: row['DNI'] || row['dni'] || ''
        }));

        setEmpleadosPreview(empleados);
        setArchivoNombre(file.name);
      } catch (error) {
        console.error('Error al leer el archivo:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error al cargar archivo',
          text: 'Asegúrate de que sea un archivo Excel válido con las columnas correctas.',
          confirmButtonColor: '#3498db'
        });
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const handleCargarPlanilla = () => {
    if (empleadosPreview.length > 0) {
      onFileLoaded(empleadosPreview);
      Swal.fire({
        title: 'Archivo cargado',
        text: `Se cargaron ${empleadosPreview.length} empleado${empleadosPreview.length !== 1 ? 's' : ''} correctamente.`,
        icon: 'success',
        confirmButtonColor: '#3498db',
        timer: 2500
      });
      setEmpleadosPreview([]);
      setArchivoNombre('');
    }
  };

  const handleCancelar = () => {
    setEmpleadosPreview([]);
    setArchivoNombre('');
    // Resetear el input file
    const fileInput = document.querySelector('.file-input');
    if (fileInput) fileInput.value = '';
  };

  return (
    <>
      <div className="file-uploader">
        <div className="uploader-header">
          <h2><FaFileUpload /> Cargar Listado de Empleados</h2>
          <button
            className="btn-ejemplo"
            onClick={() => setMostrarModal(true)}
          >
            <FaEye /> Ver Ejemplo
          </button>
        </div>
        <p className="instructions">
          Sube un archivo Excel (.xlsx) con las columnas: <strong>Nombre y Apellido</strong> y <strong>DNI</strong>
        </p>
        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={handleFileUpload}
          className="file-input"
        />

        {empleadosPreview.length > 0 && (
          <div className="preview-section">
            <div className="preview-header">
              <h3>Vista Previa - {archivoNombre}</h3>
              <span className="preview-count">{empleadosPreview.length} empleado{empleadosPreview.length !== 1 ? 's' : ''} encontrado{empleadosPreview.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="preview-table">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nombre y Apellido</th>
                    <th>DNI</th>
                  </tr>
                </thead>
                <tbody>
                  {empleadosPreview.slice(0, 5).map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.nombreApellido}</td>
                      <td>{emp.dni}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {empleadosPreview.length > 5 && (
                <p className="preview-mas">...y {empleadosPreview.length - 5} empleado{empleadosPreview.length - 5 !== 1 ? 's' : ''} más</p>
              )}
            </div>
            <div className="preview-actions">
              <button onClick={handleCancelar} className="btn-cancelar-preview">
                <FaTrashAlt /> Cancelar
              </button>
              <button onClick={handleCargarPlanilla} className="btn-cargar-preview">
                <FaCheckCircle /> Cargar Planilla
              </button>
            </div>
          </div>
        )}
      </div>

      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📋 Ejemplo de Archivo Excel</h3>
              <button
                className="modal-close"
                onClick={() => setMostrarModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <p className="modal-descripcion">
                El archivo Excel debe tener las siguientes columnas en la primera fila:
              </p>

              <div className="tabla-ejemplo">
                <table>
                  <thead>
                    <tr>
                      <th>Nombre y Apellido</th>
                      <th>DNI</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Juan Pérez</td>
                      <td>12345678</td>
                    </tr>
                    <tr>
                      <td>María González</td>
                      <td>87654321</td>
                    </tr>
                    <tr>
                      <td>Carlos Rodríguez</td>
                      <td>11223344</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="modal-notas">
                <h4>📌 Notas importantes:</h4>
                <ul>
                  <li>El archivo debe ser formato Excel (.xlsx o .xls)</li>
                  <li>Los nombres de las columnas deben ser exactamente: <strong>Nombre y Apellido</strong> y <strong>DNI</strong></li>
                  <li>Los datos deben comenzar desde la fila 2 (fila 1 son los encabezados)</li>
                  <li>No dejar filas vacías entre los datos</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn-cerrar-modal"
                onClick={() => setMostrarModal(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FileUploader;
