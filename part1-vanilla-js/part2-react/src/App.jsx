import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MealCard from './components/MealCard';
import './index.css';

function App() {
  const [meals, setMeals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchTerm) return;

    const fetchMeals = async () => {
      setIsLoading(true);
      setError('');
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`);
        const data = await res.json();
        setMeals(data.meals || []);
      } catch (err) {
        setError('An error occurred. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeals();
  }, [searchTerm]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="container">
      <header>
        <h1>🍳 Recipe Finder (React)</h1>
        <SearchBar onSearch={handleSearch} />
      </header>
      <main>
        <div className="results-grid">
          {isLoading && <p className="status-message">Loading...</p>}
          {error && <p className="status-message">{error}</p>}
          {!isLoading && !error && meals.length === 0 && searchTerm && (
            <p className="status-message">No recipes found.</p>
          )}
          {!isLoading && !error && meals.map(meal => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
