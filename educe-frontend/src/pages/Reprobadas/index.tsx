import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './reprobadas.css';

interface Nota {
  id: number;
  materia: string;
  nota: number;
  estado: string;
  fecha: string;
}

const Reprobadas: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Nota[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Datos de ejemplo - solo reprobadas
  const todasLasNotas: Nota[] = [
    { id: 3, materia: 'Inglés', nota: 2.5, estado: 'Reprobado', fecha: '2024-06-03' },
    { id: 6, materia: 'Química', nota: 2.0, estado: 'Reprobado', fecha: '2024-06-06' },
  ];

  // Generar más datos
  for (let i = 7; i <= 45; i++) {
    const materias = ['Biología', 'Arte', 'Música', 'Educación Física', 'Ética', 'Filosofía'];
    todasLasNotas.push({
      id: i,
      materia: materias[i % materias.length] + ' ' + i,
      nota: Math.round((1 + Math.random() * 2) * 10) / 10,
      estado: 'Reprobado',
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
    <div className="reprobadas-page">
      <Navbar />
      
      <div className="reprobadas-main">
        <div className="reprobadas-header">
          <h1>Materias Reprobadas</h1>
          <span className="total-reprobadas">Total: {todasLasNotas.length}</span>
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
              <table className="table-reprobadas">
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
                      <td><i className="fas fa-times-circle" style={{ color: '#dc2626' }}></i> {nota.materia}</td>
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

export default Reprobadas;