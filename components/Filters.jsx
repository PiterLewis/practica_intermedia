import React from 'react';
import './Filters.css';

const Filters = ({genres, selectedGenre, onGenreChange, sortBy, onSortChange,resultsCount,totalCount }) => {

  return (
    <div className="filters-container">
      <div className="filters-content">
        {/* Filtramos por género */}
        <div className="filter-group">
          <label htmlFor="genre-select" className="filter-label">Género:</label>
          <select id="genre-select" className="filter-select" value={selectedGenre} onChange={(e) => onGenreChange(e.target.value)}>
            
            <option value="">Todos los géneros</option>
            {genres.map(genre => (
                <option key={genre} value={genre}>
                {genre} {/* Un option por cada genero que haya */}
                </option>
            ))}

          </select>
        </div>

        {/* ordenación por */}
        <div className="filter-group">
          <label htmlFor="sort-select" className="filter-label">
            Ordenar por:
          </label>

          <select id="sort-select" className="filter-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
            <option value="name">Nombre (A-Z)</option>
            <option value="rating">Valoración (Mayor primero)</option>
            <option value="premiered">Fecha de estreno (Más reciente)</option>
          </select>

        </div>

        {/*conteo de resultados */}
        <div className="results-counter">
          Mostrando <strong>{resultsCount}</strong> de <strong>{totalCount}</strong> series
        </div>
      </div>

      {/* boton para limpiar filtros */}
      {/* Evalua sortBy != name si selectedGenre es 1 y si es asi sale el boton para limpiar*/}
      {(selectedGenre || sortBy !== 'name') && (
        <button className="clear-filters-btn" onClick={() => {onGenreChange(''); onSortChange('name');}}>
        Limpiar filtros
        </button>
      
      )}
    </div>
  );
};

export default Filters;