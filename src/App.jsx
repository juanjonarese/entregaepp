import { useState } from 'react';
import FileUploader from './components/FileUploader';
import Planilla from './components/Planilla';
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
      alert('Por favor, carga primero un archivo con empleados.');
      return;
    }
    setMostrarPlanillas(true);
  };

  const handleImprimir = () => {
    window.print();
  };

  const handleVolver = () => {
    setMostrarPlanillas(false);
  };

  return (
    <div className="app-container">
      {!mostrarPlanillas ? (
        <div className="panel-control">
          <div className="header-app">
            <h1>🛡️ Generador de Planillas EPP</h1>
            <p className="subtitulo">Sistema de gestión de entrega de elementos de protección personal</p>
          </div>

          <div className="datos-empresa">
            <h2>Datos de la Empresa</h2>
            <div className="form-empresa">
              <div className="form-group">
                <label htmlFor="razonSocial">Razón Social</label>
                <input
                  id="razonSocial"
                  type="text"
                  value={datosEmpresa.razonSocial}
                  onChange={(e) => handleEmpresaChange('razonSocial', e.target.value)}
                  placeholder="Ingrese la razón social"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cuit">CUIT</label>
                <input
                  id="cuit"
                  type="text"
                  value={datosEmpresa.cuit}
                  onChange={(e) => handleEmpresaChange('cuit', e.target.value)}
                  placeholder="XX-XXXXXXXX-X"
                />
              </div>

              <div className="form-group">
                <label htmlFor="direccion">Dirección</label>
                <input
                  id="direccion"
                  type="text"
                  value={datosEmpresa.direccion}
                  onChange={(e) => handleEmpresaChange('direccion', e.target.value)}
                  placeholder="Calle y número"
                />
              </div>

              <div className="form-group">
                <label htmlFor="localidad">Localidad</label>
                <input
                  id="localidad"
                  type="text"
                  value={datosEmpresa.localidad}
                  onChange={(e) => handleEmpresaChange('localidad', e.target.value)}
                  placeholder="Localidad"
                />
              </div>

              <div className="form-group">
                <label htmlFor="codigoPostal">Código Postal</label>
                <input
                  id="codigoPostal"
                  type="text"
                  value={datosEmpresa.codigoPostal}
                  onChange={(e) => handleEmpresaChange('codigoPostal', e.target.value)}
                  placeholder="XXXX"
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
              <h3>✅ Empleados cargados: {empleados.length}</h3>
              <div className="tabla-empleados">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Nombre y Apellido</th>
                      <th>DNI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {empleados.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.nombreApellido}</td>
                        <td>{emp.dni}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="botones-accion">
                <button onClick={handleGenerarPlanillas} className="btn-generar">
                  📄 Generar Planillas
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="vista-planillas">
          <div className="barra-herramientas no-print">
            <button onClick={handleVolver} className="btn-volver">
              ← Volver
            </button>
            <div className="info-planillas">
              {empleados.length} planilla{empleados.length !== 1 ? 's' : ''} generada{empleados.length !== 1 ? 's' : ''}
            </div>
            <button onClick={handleImprimir} className="btn-imprimir">
              🖨️ Imprimir Todo
            </button>
          </div>

          <div className="contenedor-planillas">
            {empleados.map((empleado, index) => (
              <Planilla
                key={empleado.id}
                empleado={empleado}
                datosEmpresa={datosEmpresa}
                elementosEPP={elementosEPP}
                mostrarSaltosPagina={index < empleados.length - 1}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
