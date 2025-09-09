import React, { useContext } from 'react';
import LocaleContext from '../contexts/LocaleContext';

function SearchBar({ onSearch }) {
  const { locale } = useContext(LocaleContext);

  const placeholder = locale === 'id' ? 'Cari berdasarkan judul ...' : 'Search by title...';

  return (
    <div className="search-bar">
      <input 
        type="text" 
        placeholder={placeholder}
        onChange={(event) => onSearch(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;