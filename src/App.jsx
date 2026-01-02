import { useState } from 'react';
import FileUploader from './components/FileUploader';
import Planilla from './components/Planilla';
import Swal from 'sweetalert2';
import { FaShieldAlt, FaCheckCircle, FaTrashAlt, FaFileAlt, FaPrint, FaArrowLeft, FaEdit, FaTimesCircle } from 'react-icons/fa';
import './App.css';

const ElementoEPP = ({ nombre, label, elemento, onCheckChange, onMarcaChange, onCertificacionChange, onCantidadChange }) => (
  <div className="epp-item">
    <div className="epp-header">
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={elemento.checked}
          onChange={() => onCheckChange(nombre)}
        />
        <span className="epp-label">{label}</span>
      </label>
    </div>
    {elemento.checked && (
      <div className="epp-detalles">
        <div className="campo-grupo">
          <label>Marca:</label>
          <input
            type="text"
            className="campo-detalle"
            placeholder="Ingrese marca"
            value={elemento.marca}
            onChange={(e) => onMarcaChange(nombre, e.target.value)}
          />
        </div>
        <div className="campo-grupo">
          <label>Certificación:</label>
          <select
            className="campo-detalle-small"
            value={elemento.certificacion}
            onChange={(e) => onCertificacionChange(nombre, e.target.value)}
          >
            <option value="SI">SI</option>
            <option value="NO">NO</option>
          </select>
        </div>
        <div className="campo-grupo">
          <label>Cantidad:</label>
          <input
            type="number"
            min="1"
            className="campo-detalle-small"
            placeholder="Cant."
            value={elemento.cantidad}
            onChange={(e) => onCantidadChange(nombre, e.target.value)}
          />
        </div>
      </div>
    )}
  </div>
);

const ElementoPersonalizado = ({ nombre, numero, elemento, onCheckChange, onProductoChange, onTipoModeloChange, onMarcaChange, onCertificacionChange, onCantidadChange }) => (
  <div className="epp-item personalizado">
    <div className="epp-header">
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={elemento.checked}
          onChange={() => onCheckChange(nombre)}
        />
        <span className="epp-label">Elemento Personalizado {numero}</span>
      </label>
    </div>
    {elemento.checked && (
      <div className="epp-detalles">
        <div className="campo-grupo">
          <label>Categoría:</label>
          <input
            type="text"
            className="campo-detalle"
            placeholder="Ej: PROTECCION CRANEANA"
            value={elemento.producto}
            onChange={(e) => onProductoChange(nombre, e.target.value)}
          />
        </div>
        <div className="campo-grupo">
          <label>Tipo/Modelo:</label>
          <input
            type="text"
            className="campo-detalle"
            placeholder="Ej: CASCO"
            value={elemento.tipoModelo}
            onChange={(e) => onTipoModeloChange(nombre, e.target.value)}
          />
        </div>
        <div className="campo-grupo">
          <label>Marca:</label>
          <input
            type="text"
            className="campo-detalle"
            placeholder="Ingrese marca"
            value={elemento.marca}
            onChange={(e) => onMarcaChange(nombre, e.target.value)}
          />
        </div>
        <div className="campo-grupo">
          <label>Certificación:</label>
          <select
            className="campo-detalle-small"
            value={elemento.certificacion}
            onChange={(e) => onCertificacionChange(nombre, e.target.value)}
          >
            <option value="SI">SI</option>
            <option value="NO">NO</option>
          </select>
        </div>
        <div className="campo-grupo">
          <label>Cantidad:</label>
          <input
            type="number"
            min="1"
            className="campo-detalle-small"
            placeholder="Cant."
            value={elemento.cantidad}
            onChange={(e) => onCantidadChange(nombre, e.target.value)}
          />
        </div>
      </div>
    )}
  </div>
);

function App() {
  const [empleados, setEmpleados] = useState([]);
  const [mostrarPlanillas, setMostrarPlanillas] = useState(false);
  const [empleadoEditando, setEmpleadoEditando] = useState(null);
  const [datosEmpresa, setDatosEmpresa] = useState({
    razonSocial: '',
    cuit: '',
    direccion: '',
    localidad: '',
    codigoPostal: ''
  });

  const [elementosEPP, setElementosEPP] = useState({
    casco: { checked: false, producto: 'PROTECCION CRANEANA', tipoModelo: 'CASCO', marca: '', certificacion: 'SI', cantidad: '' },
    lentes: { checked: false, producto: 'PROTECCION VISUAL', tipoModelo: 'LENTES', marca: '', certificacion: 'SI', cantidad: '' },
    guantes: { checked: false, producto: 'PROTECCION MANOS', tipoModelo: 'GUANTES', marca: '', certificacion: 'SI', cantidad: '' },
    camisa: { checked: false, producto: 'PROTECCION TORSO', tipoModelo: 'CAMISA', marca: '', certificacion: 'SI', cantidad: '' },
    pantalon: { checked: false, producto: 'PROTECCION PIERNAS', tipoModelo: 'PANTALON', marca: '', certificacion: 'SI', cantidad: '' },
    botines: { checked: false, producto: 'PROTECCION PIES', tipoModelo: 'BOTINES', marca: '', certificacion: 'SI', cantidad: '' },
    botas: { checked: false, producto: 'PROTECCION PIES', tipoModelo: 'BOTAS', marca: '', certificacion: 'SI', cantidad: '' },
    barbijo: { checked: false, producto: 'PROTECCION RESPIRATORIA', tipoModelo: 'BARBIJO', marca: '', certificacion: 'SI', cantidad: '' },
    camperaTermica: { checked: false, producto: 'PROTECCION TORSO', tipoModelo: 'CAMPERA TERMICA', marca: '', certificacion: 'SI', cantidad: '' },
    cofia: { checked: false, producto: 'PROTECCION CRANEANA', tipoModelo: 'COFIA', marca: '', certificacion: 'SI', cantidad: '' },
    delantal: { checked: false, producto: 'PROTECCION TORSO', tipoModelo: 'DELANTAL', marca: '', certificacion: 'SI', cantidad: '' },
    fajaLumbar: { checked: false, producto: 'PROTECCION LUMBAR', tipoModelo: 'FAJA LUMBAR', marca: '', certificacion: 'SI', cantidad: '' },
    protectorAuditivo: { checked: false, producto: 'PROTECCION AUDITIVA', tipoModelo: 'PROTECTOR AUDITIVO', marca: '', certificacion: 'SI', cantidad: '' },
    personalizado1: { checked: false, producto: '', tipoModelo: '', marca: '', certificacion: 'SI', cantidad: '' },
    personalizado2: { checked: false, producto: '', tipoModelo: '', marca: '', certificacion: 'SI', cantidad: '' }
  });

  const handleFileLoaded = (data) => {
    setEmpleados(data);
    setMostrarPlanillas(false);
  };

  const handleEmpresaChange = (campo, valor) => {
    setDatosEmpresa(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const handleElementoEPPChange = (elemento) => {
    setElementosEPP(prev => ({
      ...prev,
      [elemento]: {
        ...prev[elemento],
        checked: !prev[elemento].checked
      }
    }));
  };

  const handleCantidadChange = (elemento, valor) => {
    setElementosEPP(prev => ({
      ...prev,
      [elemento]: {
        ...prev[elemento],
        cantidad: valor
      }
    }));
  };

  const handleMarcaChange = (elemento, valor) => {
    setElementosEPP(prev => ({
      ...prev,
      [elemento]: {
        ...prev[elemento],
        marca: valor
      }
    }));
  };

  const handleCertificacionChange = (elemento, valor) => {
    setElementosEPP(prev => ({
      ...prev,
      [elemento]: {
        ...prev[elemento],
        certificacion: valor
      }
    }));
  };

  const handleNombrePersonalizadoChange = (elemento, valor) => {
    setElementosEPP(prev => ({
      ...prev,
      [elemento]: {
        ...prev[elemento],
        tipoModelo: valor
      }
    }));
  };

  const handleProductoPersonalizadoChange = (elemento, valor) => {
    setElementosEPP(prev => ({
      ...prev,
      [elemento]: {
        ...prev[elemento],
        producto: valor
      }
    }));
  };

  const handleGenerarPlanillas = () => {
    if (empleados.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Sin empleados',
        text: 'Por favor, carga primero un archivo con empleados.',
        confirmButtonColor: '#3498db'
      });
      return;
    }

    // Validar campos de empresa requeridos
    if (!datosEmpresa.razonSocial.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Campo requerido',
        text: 'Por favor, completa el campo "Razón Social".',
        confirmButtonColor: '#3498db'
      });
      return;
    }
    if (!datosEmpresa.cuit.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Campo requerido',
        text: 'Por favor, completa el campo "CUIT".',
        confirmButtonColor: '#3498db'
      });
      return;
    }
    if (!datosEmpresa.direccion.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Campo requerido',
        text: 'Por favor, completa el campo "Dirección".',
        confirmButtonColor: '#3498db'
      });
      return;
    }
    if (!datosEmpresa.localidad.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Campo requerido',
        text: 'Por favor, completa el campo "Localidad".',
        confirmButtonColor: '#3498db'
      });
      return;
    }
    if (!datosEmpresa.codigoPostal.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Campo requerido',
        text: 'Por favor, completa el campo "Código Postal".',
        confirmButtonColor: '#3498db'
      });
      return;
    }

    setMostrarPlanillas(true);
    Swal.fire({
      title: 'Planillas generadas',
      text: `Se generaron ${empleados.length} planilla${empleados.length !== 1 ? 's' : ''} correctamente.`,
      icon: 'success',
      confirmButtonColor: '#3498db',
      timer: 2500
    });
  };

  const handleImprimir = () => {
    window.print();
  };

  const handleVolver = () => {
    setMostrarPlanillas(false);
  };

  const handleEliminarEmpleado = (id) => {
    Swal.fire({
      title: '¿Eliminar empleado?',
      text: '¿Estás seguro de que deseas eliminar este empleado?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#95a5a6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        setEmpleados(empleados.filter(emp => emp.id !== id));
        setMostrarPlanillas(false);
        Swal.fire({
          title: 'Eliminado',
          text: 'El empleado ha sido eliminado.',
          icon: 'success',
          confirmButtonColor: '#3498db',
          timer: 2000
        });
      }
    });
  };

  const handleEliminarTodos = () => {
    Swal.fire({
      title: '¿Eliminar todos?',
      text: '¿Estás seguro de que deseas eliminar todos los empleados? Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#95a5a6',
      confirmButtonText: 'Sí, eliminar todos',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        setEmpleados([]);
        setMostrarPlanillas(false);
        Swal.fire({
          title: 'Eliminados',
          text: 'Todos los empleados han sido eliminados.',
          icon: 'success',
          confirmButtonColor: '#3498db',
          timer: 2000
        });
      }
    });
  };

  const handleEditarEmpleado = (id) => {
    setEmpleadoEditando(id);
  };

  const handleGuardarEmpleado = (id, nuevoNombre, nuevoDni) => {
    setEmpleados(empleados.map(emp =>
      emp.id === id
        ? { ...emp, nombreApellido: nuevoNombre, dni: nuevoDni }
        : emp
    ));
    setEmpleadoEditando(null);
  };

  const handleCancelarEdicion = () => {
    setEmpleadoEditando(null);
  };

  return (
    <div className="app-container">
      {!mostrarPlanillas ? (
        <div className="panel-control">
          <div className="header-app">
            <h1><FaShieldAlt /> Generador de Planillas EPP</h1>
            <p className="subtitulo">Sistema de gestión de entrega de elementos de protección personal</p>
          </div>

          <div className="datos-empresa">
            <h2>Datos de la Empresa</h2>
            <div className="form-empresa">
              <div className="form-group">
                <label htmlFor="razonSocial">Razón Social *</label>
                <input
                  id="razonSocial"
                  type="text"
                  value={datosEmpresa.razonSocial}
                  onChange={(e) => handleEmpresaChange('razonSocial', e.target.value)}
                  placeholder="Ingrese la razón social"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="cuit">CUIT *</label>
                <input
                  id="cuit"
                  type="text"
                  value={datosEmpresa.cuit}
                  onChange={(e) => handleEmpresaChange('cuit', e.target.value)}
                  placeholder="XX-XXXXXXXX-X"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="direccion">Dirección *</label>
                <input
                  id="direccion"
                  type="text"
                  value={datosEmpresa.direccion}
                  onChange={(e) => handleEmpresaChange('direccion', e.target.value)}
                  placeholder="Calle y número"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="localidad">Localidad *</label>
                <input
                  id="localidad"
                  type="text"
                  value={datosEmpresa.localidad}
                  onChange={(e) => handleEmpresaChange('localidad', e.target.value)}
                  placeholder="Localidad"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="codigoPostal">Código Postal *</label>
                <input
                  id="codigoPostal"
                  type="text"
                  value={datosEmpresa.codigoPostal}
                  onChange={(e) => handleEmpresaChange('codigoPostal', e.target.value)}
                  placeholder="XXXX"
                  required
                />
              </div>
            </div>
          </div>

          <div className="elementos-epp">
            <h2>Elementos de Protección Personal</h2>
            <p className="instrucciones-epp">Seleccione los elementos, complete marca, certificación y cantidad:</p>

            <div className="epp-grid">
              <ElementoEPP
                nombre="barbijo"
                label="Barbijo"
                elemento={elementosEPP.barbijo}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="botines"
                label="Botines"
                elemento={elementosEPP.botines}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="botas"
                label="Botas"
                elemento={elementosEPP.botas}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="camisa"
                label="Camisa"
                elemento={elementosEPP.camisa}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="camperaTermica"
                label="Campera Térmica"
                elemento={elementosEPP.camperaTermica}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="casco"
                label="Casco"
                elemento={elementosEPP.casco}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="cofia"
                label="Cofia"
                elemento={elementosEPP.cofia}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="delantal"
                label="Delantal"
                elemento={elementosEPP.delantal}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="fajaLumbar"
                label="Faja Lumbar"
                elemento={elementosEPP.fajaLumbar}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="guantes"
                label="Guantes"
                elemento={elementosEPP.guantes}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="lentes"
                label="Lentes"
                elemento={elementosEPP.lentes}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="pantalon"
                label="Pantalón"
                elemento={elementosEPP.pantalon}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoEPP
                nombre="protectorAuditivo"
                label="Protector Auditivo"
                elemento={elementosEPP.protectorAuditivo}
                onCheckChange={handleElementoEPPChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />

              <ElementoPersonalizado
                nombre="personalizado1"
                numero="1"
                elemento={elementosEPP.personalizado1}
                onCheckChange={handleElementoEPPChange}
                onProductoChange={handleProductoPersonalizadoChange}
                onTipoModeloChange={handleNombrePersonalizadoChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
              <ElementoPersonalizado
                nombre="personalizado2"
                numero="2"
                elemento={elementosEPP.personalizado2}
                onCheckChange={handleElementoEPPChange}
                onProductoChange={handleProductoPersonalizadoChange}
                onTipoModeloChange={handleNombrePersonalizadoChange}
                onMarcaChange={handleMarcaChange}
                onCertificacionChange={handleCertificacionChange}
                onCantidadChange={handleCantidadChange}
              />
            </div>
          </div>

          <FileUploader onFileLoaded={handleFileLoaded} />

          {empleados.length > 0 && (
            <div className="lista-empleados">
              <h3><FaCheckCircle /> Empleados cargados: {empleados.length}</h3>
              <div className="tabla-empleados">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Nombre y Apellido</th>
                      <th>DNI</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {empleados.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.nombreApellido}</td>
                        <td>{emp.dni}</td>
                        <td>
                          <button
                            onClick={() => handleEliminarEmpleado(emp.id)}
                            className="btn-eliminar"
                            title="Eliminar empleado"
                          >
                            <FaTrashAlt />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="botones-accion">
                <button onClick={handleEliminarTodos} className="btn-eliminar-todos">
                  <FaTrashAlt /> Eliminar Todos
                </button>
                <button onClick={handleGenerarPlanillas} className="btn-generar">
                  <FaFileAlt /> Generar Planillas
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="vista-planillas">
          <div className="barra-herramientas no-print">
            <button onClick={handleVolver} className="btn-volver">
              <FaArrowLeft /> Volver
            </button>
            <div className="info-planillas">
              {empleados.length} planilla{empleados.length !== 1 ? 's' : ''} generada{empleados.length !== 1 ? 's' : ''}
            </div>
            <button onClick={handleImprimir} className="btn-imprimir">
              <FaPrint /> Imprimir Todo
            </button>
          </div>

          <div className="contenedor-planillas">
            {empleados.map((empleado, index) => (
              <div key={empleado.id} className="planilla-wrapper">
                <div className="planilla-acciones no-print">
                  <button
                    onClick={() => handleEditarEmpleado(empleado.id)}
                    className="btn-editar-planilla"
                    disabled={empleadoEditando !== null && empleadoEditando !== empleado.id}
                  >
                    <FaEdit /> Editar
                  </button>
                  <button
                    onClick={() => handleEliminarEmpleado(empleado.id)}
                    className="btn-eliminar-planilla"
                  >
                    <FaTrashAlt /> Eliminar
                  </button>
                </div>
                <Planilla
                  empleado={empleado}
                  datosEmpresa={datosEmpresa}
                  elementosEPP={elementosEPP}
                  mostrarSaltosPagina={index < empleados.length - 1}
                  estaEditando={empleadoEditando === empleado.id}
                  onGuardar={handleGuardarEmpleado}
                  onCancelar={handleCancelarEdicion}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
