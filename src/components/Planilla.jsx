import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { FaSave, FaTimes } from 'react-icons/fa';

const Planilla = ({ empleado, datosEmpresa, elementosEPP, mostrarSaltosPagina = true, estaEditando = false, onGuardar, onCancelar }) => {
  const [nombreEditado, setNombreEditado] = useState(empleado.nombreApellido);
  const [dniEditado, setDniEditado] = useState(empleado.dni);

  useEffect(() => {
    setNombreEditado(empleado.nombreApellido);
    setDniEditado(empleado.dni);
  }, [empleado]);

  const handleGuardar = () => {
    if (nombreEditado.trim() && dniEditado.trim()) {
      onGuardar(empleado.id, nombreEditado, dniEditado);
      Swal.fire({
        title: 'Guardado',
        text: 'Los cambios se han guardado correctamente.',
        icon: 'success',
        confirmButtonColor: '#3498db',
        timer: 2000
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Campos incompletos',
        text: 'Por favor completa todos los campos.',
        confirmButtonColor: '#3498db'
      });
    }
  };

  // Obtener fecha actual en formato DD/MM/YYYY
  const fechaActual = new Date().toLocaleDateString('es-AR');

  // Generar lista de elementos seleccionados
  const elementosSeleccionados = Object.entries(elementosEPP)
    .filter(([key, value]) => value.checked)
    .map(([key, value]) => {
      return {
        producto: value.producto || '',
        tipo: value.tipoModelo || '',
        marca: value.marca || '',
        certificacion: value.certificacion || 'SI',
        cantidad: value.cantidad || '1'
      };
    });

  return (
    <div className={`planilla ${mostrarSaltosPagina ? 'page-break' : ''}`}>
      {/* ENCABEZADO */}
      <div className="header">
        <h1 className="titulo">
          CONSTANCIA DE ENTREGA DE ROPA DE TRABAJO Y ELEMENTOS DE PROTECCIÓN PERSONAL
        </h1>
      </div>

      {/* DATOS DE LA EMPRESA */}
      <div className="seccion-empresa">
        <div className="fila-empresa">
          <div className="campo-empresa">
            <strong>Razón Social:</strong> {datosEmpresa.razonSocial}
          </div>
          <div className="campo-empresa">
            <strong>C.U.I.T.:</strong> {datosEmpresa.cuit}
          </div>
        </div>
        <div className="fila-empresa">
          <div className="campo-empresa">
            <strong>Dirección:</strong> {datosEmpresa.direccion}
          </div>
          <div className="campo-empresa">
            <strong>Localidad:</strong> {datosEmpresa.localidad}
          </div>
          <div className="campo-empresa-pequeño">
            <strong>C.P.:</strong> {datosEmpresa.codigoPostal}
          </div>
        </div>
      </div>

      {/* DATOS DEL TRABAJADOR */}
      <div className="seccion-trabajador">
        <div className="fila-trabajador">
          <div className="campo-trabajador">
            <strong>Nombre y Apellido del Trabajador:</strong>{' '}
            {estaEditando ? (
              <input
                type="text"
                value={nombreEditado}
                onChange={(e) => setNombreEditado(e.target.value)}
                className="input-editar"
                placeholder="Nombre y Apellido"
              />
            ) : (
              empleado.nombreApellido
            )}
          </div>
          <div className="campo-trabajador-dni">
            <strong>D.N.I.:</strong>{' '}
            {estaEditando ? (
              <input
                type="text"
                value={dniEditado}
                onChange={(e) => setDniEditado(e.target.value)}
                className="input-editar"
                placeholder="DNI"
              />
            ) : (
              empleado.dni
            )}
          </div>
        </div>
      </div>

      {/* TABLA DE EPP */}
      <table className="tabla-epp">
        <thead>
          <tr>
            <th rowSpan="2">Producto</th>
            <th rowSpan="2">Tipo / Modelo</th>
            <th rowSpan="2">Marca</th>
            <th colSpan="2">Posee certificación</th>
            <th rowSpan="2">Cantidad</th>
            <th rowSpan="2">Fecha de entrega</th>
            <th rowSpan="2">Firma del trabajador</th>
          </tr>
          <tr>
            <th className="cert-col">SI</th>
            <th className="cert-col">NO</th>
          </tr>
        </thead>
        <tbody>
          {elementosSeleccionados.map((item, index) => (
            <tr key={index}>
              <td>{item.producto}</td>
              <td>{item.tipo}</td>
              <td>{item.marca}</td>
              <td className="cert-check">{item.certificacion === 'SI' ? 'X' : ''}</td>
              <td className="cert-check">{item.certificacion === 'NO' ? 'X' : ''}</td>
              <td>{item.cantidad}</td>
              <td>{fechaActual}</td>
              <td className="celda-firma"></td>
            </tr>
          ))}
          {/* Filas vacías para mantener el formato */}
          {[...Array(Math.max(0, 10 - elementosSeleccionados.length))].map((_, index) => (
            <tr key={`vacia-${index}`} className="fila-vacia">
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
              <td>&nbsp;</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* INFORMACIÓN ADICIONAL */}
      <div className="seccion-info-adicional">
        <strong>Información adicional:</strong>
        <div className="info-adicional-contenido">
          {/* Espacio para notas adicionales */}
        </div>
      </div>

      {/* BOTONES DE EDICIÓN */}
      {estaEditando && (
        <div className="botones-edicion no-print">
          <button onClick={handleGuardar} className="btn-guardar-edicion">
            <FaSave /> Guardar Cambios
          </button>
          <button onClick={onCancelar} className="btn-cancelar-edicion">
            <FaTimes /> Cancelar
          </button>
        </div>
      )}
    </div>
  );
};

export default Planilla;
