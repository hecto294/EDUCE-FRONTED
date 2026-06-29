import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './aprobadas.css';

interface Nota {
  id: number;
  materia: string;
  nota: number;
  estado: string;
  fecha: string;
}

const Aprobadas: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Nota[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Datos de ejemplo - solo aprobadas
  const todasLasNotas: Nota[] = [
    { id: 1, materia: 'Matemáticas', nota: 4.5, estado: 'Aprobado', fecha: '2024-06-01' },
    { id: 2, materia: 'Español', nota: 3.8, estado: 'Aprobado', fecha: '2024-06-02' },
    { id: 4, materia: 'Programación', nota: 4.8, estado: 'Aprobado', fecha: '2024-06-04' },
    { id: 5, materia: 'Física', nota: 3.2, estado: 'Aprobado', fecha: '2024-06-05' },
    { id: 7, materia: 'Historia', nota: 4.0, estado: 'Aprobado', fecha: '2024-06-07' },
    { id: 8, materia: 'Geografía', nota: 3.5, estado: 'Aprobado', fecha: '2024-06-08' },
  ];

  // Generar más datos
  for (let i = 9; i <= 45; i++) {
    const materias = ['Biología', 'Arte', 'Música', 'Educación Física', 'Ética', 'Filosofía'];
    todasLasNotas.push({
      id: i,
      materia: materias[i % materias.length] + ' ' + i,
      nota: Math.round((3 + Math.random() * 2) * 10) / 10,
      estado: 'Aprobado',
      fecha: `2024-06-${String(i).padStart(2, '0')}`,
    });
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    setCurrentPage(1);
    
    const filtered = todasLasNotas.filter(item =>
      item.materia.toLowerCase().includes(searchQuery.toLowerCase()) ||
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

  const dataToShow = hasSearched ? searchResults : todasLasNotas;
  const totalPages = Math.ceil(dataToShow.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = dataToShow.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="aprobadas-page">
      <Navbar />
      
      <div className="aprobadas-main">
        <div className="aprobadas-header">
          <h1>Materias Aprobadas</h1>
          <span className="total-aprobadas">Total: {todasLasNotas.length}</span>
        </div>

        <div className="search-bar-container">
          <div className="search-bar-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar materia o nota..."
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
              <table className="table-aprobadas">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Materia</th>
                    <th>Nota</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((nota, index) => (
                    <tr key={nota.id}>
                      <td>{startIndex + index + 1}</td>
                      <td><i className="fas fa-check-circle" style={{ color: '#28a745' }}></i> {nota.materia}</td>
                      <td className="nota-valor">{nota.nota}</td>
                      <td>{nota.fecha}</td>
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
          </>
        )}
      </div>
    </div>
  );
};

export default Aprobadas;