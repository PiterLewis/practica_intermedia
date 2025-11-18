import { useState, useEffect, useRef } from 'react';
import SearchField from '../components/SearchField';
import SeriesList from '../components/SeriesList';
import SeriesModal from '../components/SeriesModal';
import Filters from '../components/Filters';
import './App.css';

const App = () => {

  const [allSeries, setAllSeries] = useState([]);
  const [filteredSeries, setFilteredSeries] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showFavorites, setShowFavorites] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const isFirstRender = useRef(true);

  //cargar favoritos desde localStorage al iniciar
  useEffect(() => {
    const storedFavorites = localStorage.getItem('tvmazeFavorites');
    if (storedFavorites) {
      try {
        const parsed = JSON.parse(storedFavorites);
        setFavorites(parsed);
        console.log('Favoritos cargados:');
      } catch (error) {
        console.error('Error al cargar favoritos:');
      }
    }
  }, []);

  //guardar favoritos en localStorage cuando cambien
  useEffect(() => {
    // Si es el primer render, NO guardamos Bug que tuve antes
    if (isFirstRender.current) {
      isFirstRender.current = false;
      console.log('Primer render, NO guardar'); // Para debug
      return;
    }

    localStorage.setItem('tvmazeFavorites', JSON.stringify(favorites));
    console.log('Favoritos guardados:', favorites.length); // Para debug
  }, [favorites]);

  //cargar todas las series al iniciar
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

  //aplicar filtros y ordenación cada vez que cambien
  useEffect(() => {
    let result = [...allSeries];

    if (searchQuery.trim()) {
      result = result.filter(series =>
        series.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedGenre) {
      result = result.filter(series =>
        series.genres && series.genres.includes(selectedGenre)
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          const ratingA = a.rating?.average || 0;
          const ratingB = b.rating?.average || 0;
          return ratingB - ratingA;
        
        case 'premiered':
          const dateA = new Date(a.premiered || '1900-01-01');
          const dateB = new Date(b.premiered || '1900-01-01');
          return dateB - dateA;
        
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredSeries(result);
  }, [allSeries, searchQuery, selectedGenre, sortBy]);

  const getAllGenres = () => {
    const genresSet = new Set();
    allSeries.forEach(series => {
      if (series.genres) {
        series.genres.forEach(genre => genresSet.add(genre));
      }
    });
    return Array.from(genresSet).sort();
  };

  const handleShowDetails = async (series) => {
    try {
      const response = await fetch(`https://api.tvmaze.com/shows/${series.id}`);
      const detailedSeries = await response.json();
      setSelectedSeries(detailedSeries);
    } catch (error) {
      console.error('Error al obtener detalles:', error);
      setSelectedSeries(series);
    }
  };

  const handleToggleFavorite = (series) => {
    setFavorites(prevFavorites => {
      const isFavorite = prevFavorites.some(fav => fav.id === series.id);
      
      if (isFavorite) {
        console.log('Quitando:', series.name); // Para debug
        return prevFavorites.filter(fav => fav.id !== series.id);
      } else {
        console.log('Añadiendo:', series.name); // Para debug
        return [...prevFavorites, series];
      }
    });
  };

  const handleCloseModal = () => {
    setSelectedSeries(null);
  };

  const isFavorite = (seriesId) => {
    return favorites.some(fav => fav.id === seriesId);
  };

  const seriesToDisplay = showFavorites ? favorites : filteredSeries;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">El amazon prime de Santi</h1>
        <p className="app-subtitle">Descubre y guarda tus series favoritas</p>
      </header>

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