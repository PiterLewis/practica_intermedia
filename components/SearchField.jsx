import './SearchField.css';

const SearchField = ({onSearch, searchQuery }) => {

    const handleChange = (e) => {
        onSearch(e.target.value);
    };

    const handleClear = () => {
        onSearch('');
    };

    return (
        <div className="search-field-container">
        <div className="search-form">
            <input type="text" className="search-input" placeholder="Buscar series por nombre..." value={searchQuery} onChange={handleChange} />
            {/*Si el searchQuery es 1( hay search query), se despliega el boton de limpiar busqueda */}
            {searchQuery && (<button type="button" className="clear-button" onClick={handleClear} title="Limpiar búsqueda">✕</button>)}
        </div>
        </div>
    );
};

export default SearchField;