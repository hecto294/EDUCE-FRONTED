import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './dashboard.css';

// Datos de ejemplo para búsqueda
const allData = [
  { id: 1, title: 'Matemáticas', description: 'Curso de matemáticas básicas', category: 'Académico' },
  { id: 2, title: 'Español', description: 'Curso de lengua castellana', category: 'Académico' },
  { id: 3, title: 'Inglés', description: 'Curso de inglés nivel intermedio', category: 'Académico' },
  { id: 4, title: 'Programación', description: 'Curso de programación en Java', category: 'Académico' },
  { id: 5, title: 'Horarios', description: 'Consulta de horarios de clase', category: 'Servicios' },
  { id: 6, title: 'Notas', description: 'Consulta de calificaciones', category: 'Servicios' },
  { id: 7, title: 'Trabajos', description: 'Envío de trabajos académicos', category: 'Servicios' },
  { id: 8, title: 'Justificar inasistencias', description: 'Justificación de faltas', category: 'Servicios' },
  { id: 9, title: 'Perfil', description: 'Información del usuario', category: 'Usuario' },
  { id: 10, title: 'Administrador', description: 'Panel de administración', category: 'Usuario' },
];

// Generar más datos para paginación
for (let i = 11; i <= 45; i++) {
  allData.push({
    id: i,
    title: `Resultado ${i}`,
    description: `Descripción del resultado número ${i}`,
    category: i % 2 === 0 ? 'Académico' : 'Servicios',
  });
}

const DashboardUser: React.FC = () => {
  const navigate = useNavigate();
  const nombre = localStorage.getItem('userName') || 'Usuario';
  const apellido = localStorage.getItem('userApellido') || '';
  const nombreCompleto = `${nombre} ${apellido}`.trim();
  const userEmail = localStorage.getItem('userEmail') || 'usuario@educe.com';
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof allData>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    setCurrentPage(1);
    
    const filtered = allData.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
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
  const totalPages = Math.ceil(searchResults.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = searchResults.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Datos de notas de ejemplo
  const notas = [
    { materia: 'Matemáticas', nota: 4.5, estado: 'Aprobado' },
    { materia: 'Español', nota: 3.8, estado: 'Aprobado' },
    { materia: 'Inglés', nota: 2.5, estado: 'Reprobado' },
    { materia: 'Programación', nota: 4.8, estado: 'Aprobado' },
  ];

  const aprobadas = notas.filter(n => n.estado === 'Aprobado').length;
  const reprobadas = notas.filter(n => n.estado === 'Reprobado').length;

  return (
    <div className="dashboard-user">
      <Navbar />

      <div className="dashboard-main-full">
        {/* BIENVENIDO */}
        <div className="welcome-simple">
          <h2>Bienvenido, {nombreCompleto}!</h2>
          <p>Has iniciado sesión correctamente. Aquí puedes gestionar tu proceso académico.</p>
        </div>

        {/* BARRA DE BÚSQUEDA */}
        <div className="search-bar-container">
          <div className="search-bar-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar cursos, servicios, usuarios..."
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

        <div className="dashboard-content-full">
          {hasSearched ? (
            <div className="search-results-section">
              <div className="search-results-header">
                <h2>
                  <i className="fas fa-search"></i> 
                  Resultados para: "{searchQuery}"
                </h2>
                <span className="results-count">{searchResults.length} resultados</span>
              </div>

              {searchResults.length === 0 ? (
                <div className="no-results">
                  <i className="fas fa-search"></i>
                  <h3>Dato no encontrado</h3>
                  <p>No se encontraron resultados para "<strong>{searchQuery}</strong>"</p>
                  <p className="suggestions">Sugerencias: Revisa la ortografía o prueba con términos más generales.</p>
                </div>
              ) : (
                <>
                  <div className="results-list">
                    {paginatedResults.map((item) => (
                      <div className="result-card" key={item.id}>
                        <div className="result-category">{item.category}</div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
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
                    Mostrando {startIndex + 1} - {Math.min(startIndex + itemsPerPage, searchResults.length)} de {searchResults.length} resultados
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              {/* ✅ TARJETAS CON NAVEGACIÓN */}
              <div className="dashboard-cards-dark">
                {/* Tarjeta: Notas Registradas */}
                <div 
                  className="card-dark" 
                  onClick={() => navigate('/notas')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-icon-dark">
                    <i className="fas fa-file-alt"></i>
                  </div>
                  <div>
                    <h3>Notas Registradas</h3>
                    <span>{notas.length}</span>
                  </div>
                </div>

                {/* Tarjeta: Materias Aprobadas */}
                <div 
                  className="card-dark" 
                  onClick={() => navigate('/aprobadas')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-icon-dark">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <div>
                    <h3>Materias Aprobadas</h3>
                    <span>{aprobadas}</span>
                  </div>
                </div>

                {/* Tarjeta: Materias Reprobadas */}
                <div 
                  className="card-dark" 
                  onClick={() => navigate('/reprobadas')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-icon-dark">
                    <i className="fas fa-times-circle"></i>
                  </div>
                  <div>
                    <h3>Materias Reprobadas</h3>
                    <span>{reprobadas}</span>
                  </div>
                </div>

                {/* Tarjeta: Horas de Clase */}
                <div 
                  className="card-dark" 
                  onClick={() => navigate('/horas')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-icon-dark">
                    <i className="fas fa-calendar-alt"></i>
                  </div>
                  <div>
                    <h3>Horas de Clase</h3>
                    <span>8h</span>
                  </div>
                </div>
              </div>

              {/* Tabla de notas */}
              <div className="table-container">
                <h2><i className="fas fa-file-alt"></i> Mis Notas</h2>
                <table className="table-notas">
                  <thead>
                    <tr>
                      <th>Materia</th>
                      <th>Nota</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {notas.map((nota, index) => (
                      <tr key={index}>
                        <td>{nota.materia}</td>
                        <td>{nota.nota}</td>
                        <td>
                          <span className={`status-badge ${nota.estado}`}>
                            {nota.estado}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardUser;