import './SeriesModal.css';

const SeriesModal = ({series, onClose, onToggleFavorite, isFavorite}) => {
  
    if (!series) return null;

    /*Cadena de fallbacks, si no existe original, coge medium, si no usa un placeholder*/
    const imageUrl = series.image?.original || series.image?.medium || './camara.png';
  
    const stripHTML = (html) => {
        if (!html) return 'No disponible';
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || 'No disponible';
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={onClose}>
            x
            </button>
            
            <div className="modal-body">
            <div className="modal-image-section">
                <img src={imageUrl} alt={series.name} className="modal-image"/>
                <button className={`modal-favorite-btn ${isFavorite ? 'active' : ''}`} onClick={() => onToggleFavorite(series)}>
                {isFavorite ? '★ En Favoritos' : '☆ Añadir a Favoritos'}
                </button>
            </div>

            <div className="modal-info-section">
                <h2 className="modal-title">{series.name}</h2>
                
                <div className="modal-metadata">
                {series.premiered && (<div className="modal-meta-item"> <strong>Estreno:</strong> {series.premiered}</div> )}
                {series.status && (<div className="modal-meta-item"><strong>Estado:</strong> {series.status}</div>)}
                {series.genres && series.genres.length > 0 && (
                    <div className="modal-meta-item">
                    <strong>Géneros:</strong> {series.genres.join(', ')}
                    </div>
                )}

                {series.rating?.average && (
                    <div className="modal-meta-item">
                    <strong>Valoración:</strong> {series.rating.average}/10
                    </div>
                )}

                {series.network?.name && (
                    <div className="modal-meta-item">
                    <strong>Cadena:</strong> {series.network.name}
                    </div>
                )}

                {series.language && (
                    <div className="modal-meta-item">
                    <strong>Idioma:</strong> {series.language}
                    </div>
                )}

                </div>

                <div className="modal-summary">
                <h3>Sinopsis</h3>
                <p>{stripHTML(series.summary)}</p>
                </div>

                {/*Si la serie tiene oficial site, devolvemos el anchor que lleva al sitio oficial */}
                {series.officialSite && (
                <a href={series.officialSite} target="_blank" rel="noopener noreferrer"className="modal-link" >
                    Sitio Oficial →
                </a>
                )}
            </div>
            </div>
        </div>
        </div>
  );
};

export default SeriesModal;