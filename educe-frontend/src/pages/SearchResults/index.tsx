import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './search.css';

interface ResultItem {
  id: number;
  title: string;
  description: string;
  category: string;
  url: string;
}

const SearchResults: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get('q') || '';
  const [results, setResults] = useState<ResultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Datos de ejemplo para búsqueda
  const allData: ResultItem[] = [
    { id: 1, title: 'Matemáticas', description: 'Curso de matemáticas básicas', category: 'Académico', url: '/dashboard/user' },
    { id: 2, title: 'Español', description: 'Curso de lengua castellana', category: 'Académico', url: '/dashboard/user' },
    { id: 3, title: 'Inglés', description: 'Curso de inglés nivel intermedio', category: 'Académico', url: '/dashboard/user' },
    { id: 4, title: 'Programación', description: 'Curso de programación en Java', category: 'Académico', url: '/dashboard/user' },
    { id: 5, title: 'Horarios', description: 'Consulta de horarios de clase', category: 'Servicios', url: '/dashboard/user' },
    { id: 6, title: 'Notas', description: 'Consulta de calificaciones', category: 'Servicios', url: '/dashboard/user' },
    { id: 7, title: 'Trabajos', description: 'Envío de trabajos académicos', category: 'Servicios', url: '/dashboard/user' },
    { id: 8, title: 'Justificar inasistencias', description: 'Justificación de faltas', category: 'Servicios', url: '/dashboard/user' },
    { id: 9, title: 'Perfil', description: 'Información del usuario', category: 'Usuario', url: '/dashboard/user' },
    { id: 10, title: 'Administrador', description: 'Panel de administración', category: 'Usuario', url: '/dashboard/admin' },
  ];

  // Generar más datos para probar paginación
  for (let i = 11; i <= 45; i++) {
    allData.push({
      id: i,
      title: `Resultado ${i}`,
      description: `Descripción del resultado número ${i}`,
      category: i % 2 === 0 ? 'Académico' : 'Servicios',
      url: '/dashboard/user'
    });
  }

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const filtered = allData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setCurrentPage(1);
      setLoading(false);
    }, 500);
  }, [query]);

  const totalPages = Math.ceil(results.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = results.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="search-page">
      <div className="search-header-page">
        <div className="search-header-content">
          <h1>Resultados de búsqueda</h1>
          <p>
            {loading ? 'Buscando...' : 
              results.length === 0 ? 'No se encontraron resultados' :
              `Se encontraron ${results.length} resultados para "${query}"`
            }
          </p>
        </div>
      </div>

      <div className="search-main">
        <div className="search-container">
          {loading ? (
            <div className="loading-results">
              <i className="fas fa-spinner fa-spin"></i>
              <span>Buscando...</span>
            </div>
          ) : results.length === 0 ? (
            <div className="no-results">
              <i className="fas fa-search"></i>
              <h2>Dato no encontrado</h2>
              <p>No se encontraron resultados para "<strong>{query}</strong>"</p>
              <p className="suggestions">Sugerencias: Revisa la ortografía o prueba con términos más generales.</p>
              <button className="btn-back" onClick={() => navigate(-1)}>
                <i className="fas fa-arrow-left"></i> Volver
              </button>
            </div>
          ) : (
            <>
              <div className="results-list">
                {paginatedResults.map((item) => (
                  <div className="result-card" key={item.id} onClick={() => navigate(item.url)}>
                    <div className="result-category">{item.category}</div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="result-link">
                      Ver más <i className="fas fa-arrow-right"></i>
                    </span>
                  </div>
                ))}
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
                Mostrando {startIndex + 1} - {Math.min(startIndex + itemsPerPage, results.length)} de {results.length} resultados
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;