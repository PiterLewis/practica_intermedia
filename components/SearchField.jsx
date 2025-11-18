import { useState } from 'react';
import './SearchField.css';

/* Componente para el campo de búsqueda */
const SearchField = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <div className="search-field-container">
      <form className="search-form" onSubmit={handleSubmit}>
        <input type="text"className="search-input" placeholder="Buscar series de TV..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
        <button type="submit" className="search-button"> 
        Buscar
        </button>
      </form>
    </div>
  );
};

export default SearchField;