import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
      <div className="flex items-center w-full">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
          className="flex-1 px-4 py-2 text-gray-700 placeholder-gray-300 border border-gray-200 rounded-l-lg focus:outline-none focus:border-gray-300"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-gray-100 text-gray-600 rounded-r-lg hover:bg-gray-200 transition border border-l-0 border-gray-200 whitespace-nowrap"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;