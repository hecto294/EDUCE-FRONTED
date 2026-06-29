import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './notas.css';

interface Nota {
  id: number;
  materia: string;
  nota: number;
  estado: string;
  fecha: string;
}

const Notas: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Nota[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Datos de ejemplo
  const todasLasNotas: Nota[] = [
    { id: 1, materia: 'Matemáticas', nota: 4.5, estado: 'Aprobado', fecha: '2024-06-01' },
    { id: 2, materia: 'Español', nota: 3.8, estado: 'Aprobado', fecha: '2024-06-02' },
    { id: 3, materia: 'Inglés', nota: 2.5, estado: 'Reprobado', fecha: '2024-06-03' },
    { id: 4, materia: 'Programación', nota: 4.8, estado: 'Aprobado', fecha: '2024-06-04' },
    { id: 5, materia: 'Física', nota: 3.2, estado: 'Aprobado', fecha: '2024-06-05' },
    { id: 6, materia: 'Química', nota: 2.0, estado: 'Reprobado', fecha: '2024-06-06' },
    { id: 7, materia: 'Historia', nota: 4.0, estado: 'Aprobado', fecha: '2024-06-07' },
    { id: 8, materia: 'Geografía', nota: 3.5, estado: 'Aprobado', fecha: '2024-06-08' },
  ];

  // Generar más datos para paginación
  const materias = ['Biología', 'Arte', 'Música', 'Educación Física', 'Ética', 'Filosofía', 'Sociología', 'Psicología', 'Informática', 'Diseño'];
  const estados = ['Aprobado', 'Reprobado'];
  
  for (let i = 9; i <= 45; i++) {
    todasLasNotas.push({
      id: i,
      materia: materias[i % materias.length] + ' ' + i,
      nota: Math.round((1 + Math.random() * 4) * 10) / 10,
      estado: estados[i % 2],
      fecha: `2024-06-${String(i).padStart(2, '0')}`,
    });
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    setCurrentPage(1);
    
    const filtered = todasLasNotas.filter(item =>
      item.materia.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.estado.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.nota.toString().includes(searchQuery)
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

  // Paginación
  const dataToShow = hasSearched ? searchResults : todasLasNotas;
  const totalPages = Math.ceil(dataToShow.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = dataToShow.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const aprobadas = todasLasNotas.filter(n => n.estado === 'Aprobado').length;
  const reprobadas = todasLasNotas.filter(n => n.estado === 'Reprobado').length;

  return (
    <div className="notas-page">
      <Navbar />
      
      <div className="notas-main">
        <div className="notas-header">
          <h1>Mis Notas</h1>
          <div className="notas-stats">
            <span>Total: {todasLasNotas.length}</span>
            <span className="aprobadas">Aprobadas: {aprobadas}</span>
            <span className="reprobadas">Reprobadas: {reprobadas}</span>
          </div>
        </div>

        {/* Barra de búsqueda */}
        <div className="search-bar-container">
          <div className="search-bar-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar por materia, estado o nota..."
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

        {/* Resultados de búsqueda */}
        {hasSearched && (
          <div className="search-info">
            <p>Resultados para: <strong>"{searchQuery}"</strong></p>
            <p>{searchResults.length} resultados encontrados</p>
          </div>
        )}

        {hasSearched && searchResults.length === 0 ? (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>Dato no encontrado</h3>
            <p>No se encontraron resultados para "<strong>{searchQuery}</strong>"</p>
            <p className="suggestions">Sugerencias: Revisa la ortografía o prueba con términos más generales.</p>
          </div>
        ) : (
          <>
            <div className="table-container">
              <table className="table-notas">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Materia</th>
                    <th>Nota</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((nota, index) => (
                    <tr key={nota.id}>
                      <td>{startIndex + index + 1}</td>
                      <td>{nota.materia}</td>
                      <td className="nota-valor">{nota.nota}</td>
                      <td>
                        <span className={`status-badge ${nota.estado}`}>
                          {nota.estado}
                        </span>
                      </td>
                      <td>{nota.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="page-btn"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="page-btn"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            )}

            <div className="results-info">
              Mostrando {startIndex + 1} - {Math.min(startIndex + itemsPerPage, dataToShow.length)} de {dataToShow.length} resultados
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Notas;