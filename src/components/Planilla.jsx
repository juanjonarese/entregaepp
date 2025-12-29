import React from 'react';

const Planilla = ({ empleado, datosEmpresa, elementosEPP, mostrarSaltosPagina = true }) => {
  // Obtener fecha actual en formato DD/MM/YYYY
  const fechaActual = new Date().toLocaleDateString('es-AR');

  // Mapeo de nombres de elementos a etiquetas legibles
  const nombresElementos = {
    barbijo: 'Barbijo',
    botines: 'Botines',
    botas: 'Botas',
    camisa: 'Camisa',
    camperaTermica: 'Campera Térmica',
    casco: 'Casco',
    cofia: 'Cofia',
    delantal: 'Delantal',
    fajaLumbar: 'Faja Lumbar',
    guantes: 'Guantes',
    lentes: 'Lentes',
    pantalon: 'Pantalón',
    protectorAuditivo: 'Protector Auditivo'
  };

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

  // Generar descripción del puesto basada en elementos seleccionados
  const descripcionPuesto = elementosSeleccionados
    .map(item => item.producto)
    .join(', ');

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
            <strong>Nombre y Apellido del Trabajador:</strong> {empleado.nombreApellido}
          </div>
          <div className="campo-trabajador-dni">
            <strong>D.N.I.:</strong> {empleado.dni}
          </div>
        </div>
      </div>

      {/* DESCRIPCIÓN DEL PUESTO */}
      <div className="seccion-descripcion">
        <div className="descripcion-header">
          <div className="descripcion-col">
            <strong>Descripción breve del puesto/s de trabajo en el/los cuales se desempeña el trabajador:</strong>
          </div>
          <div className="descripcion-col">
            <strong>Elementos de protección personal, necesarios para el trabajador, según el puesto de trabajo:</strong>
          </div>
        </div>
        <div className="descripcion-contenido">
          {descripcionPuesto}
        </div>
      </div>

      {/* TABLA DE EPP */}
      <table className="tabla-epp">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Tipo / Modelo</th>
            <th>Marca</th>
            <th>Posee certificación SI/NO</th>
            <th>Cantidad</th>
            <th>Fecha de entrega</th>
            <th>Firma del trabajador</th>
          </tr>
        </thead>
        <tbody>
          {elementosSeleccionados.map((item, index) => (
            <tr key={index}>
              <td>{item.producto}</td>
              <td>{item.tipo}</td>
              <td>{item.marca}</td>
              <td>{item.certificacion}</td>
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
    </div>
  );
};

export default Planilla;
