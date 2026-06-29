import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import './horas.css';

interface Clase {
  id: number;
  dia: string;
  hora: string;
  materia: string;
  instructor: string;
  duracion: string;
}

const Horas: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Clase[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Datos de ejemplo
  const todasLasClases: Clase[] = [
    { id: 1, dia: 'Lunes', hora: '8:00 - 10:00', materia: 'Matemáticas', instructor: 'Prof. García', duracion: '2h' },
    { id: 2, dia: 'Lunes', hora: '10:00 - 12:00', materia: 'Español', instructor: 'Prof. López', duracion: '2h' },
    { id: 3, dia: 'Martes', hora: '8:00 - 10:00', materia: 'Inglés', instructor: 'Prof. Martínez', duracion: '2h' },
    { id: 4, dia: 'Martes', hora: '10:00 - 12:00', materia: 'Programación', instructor: 'Prof. Rodríguez', duracion: '2h' },
    { id: 5, dia: 'Miércoles', hora: '8:00 - 10:00', materia: 'Física', instructor: 'Prof. Pérez', duracion: '2h' },
    { id: 6, dia: 'Miércoles', hora: '10:00 - 12:00', materia: 'Química', instructor: 'Prof. Gómez', duracion: '2h' },
    { id: 7, dia: 'Jueves', hora: '8:00 - 10:00', materia: 'Historia', instructor: 'Prof. Díaz', duracion: '2h' },
    { id: 8, dia: 'Jueves', hora: '10:00 - 12:00', materia: 'Geografía', instructor: 'Prof. Torres', duracion: '2h' },
    { id: 9, dia: 'Viernes', hora: '8:00 - 10:00', materia: 'Biología', instructor: 'Prof. Ramírez', duracion: '2h' },
    { id: 10, dia: 'Viernes', hora: '10:00 - 12:00', materia: 'Arte', instructor: 'Prof. Morales', duracion: '2h' },
  ];

  // Generar más datos para paginación
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  const materias = ['Música', 'Educación Física', 'Ética', 'Filosofía', 'Sociología', 'Psicología', 'Informática', 'Diseño'];
  const horas = ['8:00 - 10:00', '10:00 - 12:00', '14:00 - 16:00', '16:00 - 18:00'];
  const instructores = ['Sánchez', 'Romero', 'Castro', 'Mendoza', 'Silva', 'Rojas', 'Paredes', 'Molina', 'Navarro', 'Reyes'];

  for (let i = 11; i <= 45; i++) {
    todasLasClases.push({
      id: i,
      dia: dias[i % dias.length],
      hora: horas[i % horas.length],
      materia: materias[i % materias.length] + ' ' + i,
      instructor: 'Prof. ' + instructores[i % instructores.length],
      duracion: '2h',
    });
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    setCurrentPage(1);
    
    const filtered = todasLasClases.filter(item =>
      item.materia.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.dia.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hora.includes(searchQuery)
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
  const dataToShow = hasSearched ? searchResults : todasLasClases;
  const totalPages = Math.ceil(dataToShow.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = dataToShow.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calcular total de horas
  const totalHoras = todasLasClases.reduce((acc, clase) => {
    const horas = parseInt(clase.duracion);
    return acc + horas;
  }, 0);

  return (
    <div className="horas-page">
      <Navbar />
      
      <div className="horas-main">
        <div className="horas-header">
          <h1>Horas de Clase</h1>
          <div className="horas-stats">
            <span className="total-horas">Total: {todasLasClases.length} clases</span>
            <span className="total-horas-duracion">{totalHoras}h totales</span>
          </div>
        </div>

        {/* Barra de búsqueda */}
        <div className="search-bar-container">
          <div className="search-bar-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar por materia, día, instructor..."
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
              <table className="table-horas">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Día</th>
                    <th>Hora</th>
                    <th>Materia</th>
                    <th>Instructor</th>
                    <th>Duración</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((clase, index) => (
                    <tr key={clase.id}>
                      <td>{startIndex + index + 1}</td>
                      <td><i className="fas fa-calendar-day"></i> {clase.dia}</td>
                      <td><i className="fas fa-clock"></i> {clase.hora}</td>
                      <td><i className="fas fa-book"></i> {clase.materia}</td>
                      <td><i className="fas fa-user-tie"></i> {clase.instructor}</td>
                      <td>{clase.duracion}</td>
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

export default Horas;