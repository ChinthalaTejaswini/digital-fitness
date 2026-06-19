import React, { useState } from 'react';
import { nutritionAPI } from '../api/api';
import '../styles/components.css';
import { FiSearch, FiLoader } from 'react-icons/fi';

const NutritionSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const data = await nutritionAPI.search(searchQuery);
      setResults(data.data);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nutrition-search">
      <h2>Nutrition Database Search</h2>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for foods (e.g., Apple, Chicken, Rice)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? <FiLoader className="spinner" /> : 'Search'}
        </button>
      </form>

      <div className="search-results">
        {loading && <div className="loading">Searching...</div>}

        {!loading && searched && results.length === 0 && (
          <div className="no-results">No foods found. Try a different search.</div>
        )}

        {!loading && results.length > 0 && (
          <div className="results-table">
            <table>
              <thead>
                <tr>
                  <th>Food Name</th>
                  <th>Calories</th>
                  <th>Protein (g)</th>
                  <th>Carbs (g)</th>
                  <th>Fat (g)</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                {results.map((food, idx) => (
                  <tr key={idx}>
                    <td>{food.foodName || food.title}</td>
                    <td>{food.calories || 0}</td>
                    <td>{food.protein || 0}</td>
                    <td>{food.carbs || 0}</td>
                    <td>{food.fat || 0}</td>
                    <td><span className="source-badge">{food.source || 'Database'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default NutritionSearch;
