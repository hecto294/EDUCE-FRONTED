import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './admin-activos.css';

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: string;
  estado: string;
}

const AdminActivos: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Usuario[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Solo usuarios activos
  const usuariosActivos: Usuario[] = [
    { id: 1, nombre: 'Juan', apellido: 'Pérez', correo: 'juan@correo.com', rol: 'admin', estado: 'Activo' },
    { id: 2, nombre: 'Jorge', apellido: 'Paez', correo: 'jor@correo.com', rol: 'user', estado: 'Activo' },
    { id: 3, nombre: 'María', apellido: 'García', correo: 'maria@correo.com', rol: 'user', estado: 'Activo' },
    { id: 5, nombre: 'Ana', apellido: 'Martínez', correo: 'ana@correo.com', rol: 'user', estado: 'Activo' },
    { id: 6, nombre: 'Admin', apellido: 'Sistema', correo: 'admin@educer.com', rol: 'admin', estado: 'Activo' },
  ];

  const nombres = ['Pedro', 'Laura', 'David', 'Sofía', 'Daniel', 'Valentina', 'Andrés', 'Camila', 'Javier', 'Natalia'];
  const apellidos = ['Ramírez', 'Torres', 'Mendoza', 'Rojas', 'Silva', 'Castro', 'Molina', 'Navarro', 'Reyes', 'Ortiz'];
  
  for (let i = 7; i <= 45; i++) {
    usuariosActivos.push({
      id: i,
      nombre: nombres[i % nombres.length],
      apellido: apellidos[i % apellidos.length],
      correo: `${nombres[i % nombres.length].toLowerCase()}${i}@correo.com`,
      rol: i % 5 === 0 ? 'admin' : 'user',
      estado: i % 3 === 0 ? 'Inactivo' : 'Activo',
    });
  }

  // Filtrar solo activos
  const soloActivos = usuariosActivos.filter(u => u.estado === 'Activo');

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    setCurrentPage(1);
    
    const filtered = soloActivos.filter(item =>
      item.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.apellido.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.correo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.rol.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered);
  };

  const handleClearSearch = () => {
    setHasSearched(false);
    setSearchResults([]);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const dataToShow = hasSearched ? searchResults : soloActivos;
  const totalPages = Math.ceil(dataToShow.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = dataToShow.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="admin-activos-page">
      <Navbar />
      
      <div className="admin-activos-main">
        <div className="admin-activos-header">
          <h1>Usuarios Activos</h1>
          <span className="total-activos">Total: {soloActivos.length}</span>
        </div>

        <div className="search-bar-container">
          <div className="search-bar-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar usuarios activos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="btn-search" onClick={handleSearch}>
              <i className="fas fa-search"></i> Buscar
            </button>
            <button className="btn-clear" onClick={handleClearSearch}>
              <i className="fas fa-times"></i> Limpiar
            </button>
          </div>
        </div>

        {hasSearched && searchResults.length === 0 ? (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>Dato no encontrado</h3>
            <p>No se encontraron resultados para "<strong>{searchQuery}</strong>"</p>
          </div>
        ) : (
          <>
            <div className="table-container">
              <table className="table-activos">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Correo</th>
                    <th>Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((usuario, index) => (
                    <tr key={usuario.id}>
                      <td>{startIndex + index + 1}</td>
                      <td><i className="fas fa-user" style={{ color: '#28a745' }}></i> {usuario.nombre}</td>
                      <td>{usuario.apellido}</td>
                      <td>{usuario.correo}</td>
                      <td>
                        <span className={`role-badge ${usuario.rol}`}>
                          {usuario.rol === 'admin' ? 'Admin' : 'Usuario'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="page-btn">
                  <i className="fas fa-chevron-left"></i>
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button key={page} onClick={() => handlePageChange(page)} className={`page-btn ${currentPage === page ? 'active' : ''}`}>
                    {page}
                  </button>
                ))}
                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="page-btn">
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            )}

            <div className="results-info">
              Mostrando {startIndex + 1} - {Math.min(startIndex + itemsPerPage, dataToShow.length)} de {dataToShow.length} usuarios
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminActivos;