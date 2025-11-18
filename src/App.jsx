import React, { useState, useEffect } from 'react';
import SearchField from '../components/SearchField';
import SeriesList from '../components/SeriesList';
import SeriesModal from '../components/SeriesModal';
import Filters from '../components/Filters';
import './App.css';

const App = () => {

  const [allSeries, setAllSeries] = useState([]); //Para sacar todas las series de la API
  const [filteredSeries, setFilteredSeries] = useState([]); //Almacenar series despues de filtrar
  const [favorites, setFavorites] = useState([]);
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showFavorites, setShowFavorites] = useState(false);
  
  //Estados para filtrar
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('name'); // 'Filtro aplicado

  //cargar favoritos desde localStorage al iniciar
  useEffect(() => {
    const storedFavorites = localStorage.getItem('tvmazeFavorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (error) {
        console.error('Error al cargar favoritos:', error);
      }
    }
  }, []);

  // Guardar favoritos en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('tvmazeFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Cargar todas las series al iniciar
  useEffect(() => {
    const fetchAllSeries = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('https://api.tvmaze.com/shows');
        const data = await response.json();
        setAllSeries(data);
        setFilteredSeries(data);
      } catch (error) {
        console.error('Error al cargar series:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllSeries();
  }, []);

  // Aplicar filtros y ordenación cada vez que cambien
  useEffect(() => {
    let result = [...allSeries];

    // Filtro por búsqueda de nombre
    if (searchQuery.trim()) {
      result = result.filter(series =>
        series.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filtro por género
    if (selectedGenre) {
      result = result.filter(series =>
        series.genres && series.genres.includes(selectedGenre)
      );
    }

    // Ordenación
    result.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          const ratingA = a.rating?.average || 0;
          const ratingB = b.rating?.average || 0;
          return ratingB - ratingA; // Descendente (mayor primero)
        
        case 'premiered':
          const dateA = new Date(a.premiered || '1900-01-01');
          const dateB = new Date(b.premiered || '1900-01-01');
          return dateB - dateA; // Más recientes primero
        
        case 'name':
        default:
          return a.name.localeCompare(b.name); // Alfabético
      }
    });

    setFilteredSeries(result);
  }, [allSeries, searchQuery, selectedGenre, sortBy]);

  // Obtener lista única de géneros de todas las series
  const getAllGenres = () => {
    const genresSet = new Set();
    allSeries.forEach(series => {
      if (series.genres) {
        series.genres.forEach(genre => genresSet.add(genre));
      }
    });
    return Array.from(genresSet).sort();
  };

  // Función para mostrar detalles de una serie
  const handleShowDetails = async (series) => {
    try {
      // Obtener información detallada de la serie
      const response = await fetch(`https://api.tvmaze.com/shows/${series.id}`);
      const detailedSeries = await response.json();
      setSelectedSeries(detailedSeries);
    } catch (error) {
      console.error('Error al obtener detalles:', error);
      // Si falla, mostrar la info que ya tenemos
      setSelectedSeries(series);
    }
  };

  // Función para añadir/quitar de favoritos
  const handleToggleFavorite = (series) => {
    setFavorites(prevFavorites => {
      const isFavorite = prevFavorites.some(fav => fav.id === series.id);
      
      if (isFavorite) {
        return prevFavorites.filter(fav => fav.id !== series.id);
      } else {
        return [...prevFavorites, series];
      }
    });
  };

  // Función para cerrar el modal
  const handleCloseModal = () => {
    setSelectedSeries(null);
  };

  const isFavorite = (seriesId) => {
    return favorites.some(fav => fav.id === seriesId);
  };

  // Determinar qué series mostrar
  const seriesToDisplay = showFavorites ? favorites : filteredSeries;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🎬 TVMaze Series Finder</h1>
        <p className="app-subtitle">Descubre y guarda tus series favoritas</p>
      </header>

      {/* Búsqueda y filtros */}
      {!showFavorites && (
        <>
          <SearchField 
            onSearch={setSearchQuery} 
            searchQuery={searchQuery}
          />
          
          <Filters
            genres={getAllGenres()}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultsCount={filteredSeries.length}
            totalCount={allSeries.length}
          />
        </>
      )}

      {/* Botón para mostrar favoritos */}
      {favorites.length > 0 && (
        <div className="favorites-toggle">
          <button 
            className={`toggle-btn ${showFavorites ? 'active' : ''}`}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            {showFavorites ? '← Volver al catálogo' : `★ Ver Favoritos (${favorites.length})`}
          </button>
        </div>
      )}

      <main className="app-main">
        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Cargando series...</p>
          </div>
        ) : (
          <SeriesList
            series={seriesToDisplay}
            onShowDetails={handleShowDetails}
            onToggleFavorite={handleToggleFavorite}
            favorites={favorites}
            title={showFavorites ? 'Mis Series Favoritas' : null}
          />
        )}
      </main>

      {/* Modal de detalles */}
      {selectedSeries && (
        <SeriesModal
          series={selectedSeries}
          onClose={handleCloseModal}
          onToggleFavorite={handleToggleFavorite}
          isFavorite={isFavorite(selectedSeries.id)}
        />
      )}
    </div>
  );
};

export default App;