import './SeriesCard.css';

const SeriesCard = ({ series, onShowDetails, onToggleFavorite, isFavorite }) => {

    const imageUrl = series.show?.image?.medium || series.image?.medium || './camara.png';
    const seriesName = series.show?.name || series.name || 'Sin título';

    return (
        <div className="series-card">
            <div className="series-image-container">
                <img src={imageUrl} alt={seriesName} className="series-image" onClick={() => onShowDetails(series.show || series)} />
                <button className={`favorite-btn ${isFavorite ? 'active' : ''}`} onClick={() => onToggleFavorite(series.show || series)} title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'} >
            {isFavorite ? '★' : '☆'}
            </button>
            </div>
        
            <div className="series-info">
                <h3 className="series-title" onClick={() => onShowDetails(series.show || series)}>
                {seriesName}
                </h3>
            </div>
        </div>
  );
};

export default SeriesCard;