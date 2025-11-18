import SeriesCard from './SeriesCard';
import './SeriesList.css';

const SeriesList = ({ series, onShowDetails, onToggleFavorite, favorites, title }) => {
  
    if (!series || series.length === 0) {
        return (
            <div className="series-list-empty">
                <p>No se encontraron series</p>
            </div>
        );
    }

    {
    /*Verificamos si AL MENOS un elemento cumple la condicion de coincidir el id con seriesId
    en este caso comparamos uno a uno si el fav id se corresponde con el id de la peli que le pasamos
    */}
    const isFavorite = (seriesId) => {
        return favorites.some(fav => fav.id === seriesId);
    };

    return (
        <div className="series-list-section">
        {title && <h2 className="series-list-title">{title}</h2>}
        <div className="series-list-grid">
        {series.map((item) => {
          const seriesData = item.show || item;
          return (
            <SeriesCard key={seriesData.id} series={item} onShowDetails={onShowDetails} onToggleFavorite={onToggleFavorite} isFavorite={isFavorite(seriesData.id)}/>
          );
        })}
      </div>
    </div>
  );
};

export default SeriesList;