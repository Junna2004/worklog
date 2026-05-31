import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, CheckCircle } from 'lucide-react';
import './index.css';


const Dashboard=({ bucketList, visitedList, toggleBucketList, toggleVisitedList })=> {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,population,capital')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load global country data.');
        return res.json();
      })
      .then((data) => {
        const sorted = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        setCountries(sorted);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = regionFilter === '' || country.region === regionFilter;
    return matchesSearch && matchesRegion;
  });

  if (loading) return <div className="loader">Loading world exploration assets...</div>;
  if (error) return <div className="error-view">{error}</div>;

  return (
    <div className="dashboard-layout">
      {/* Search & Filter Toolbar */}
      <div className="toolbar">
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search countries..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)}>
          <option value="">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      <div className="main-content-grid">
        {/* Country Explorer Grid */}
        <div className="countries-section">
          <h3>Explore Countries ({filteredCountries.length})</h3>
          <div className="countries-grid">
            {filteredCountries.map((country) => {
              const isWished = bucketList.includes(country.cca3);
              const isVisited = visitedList.includes(country.cca3);

              return (
                <div key={country.cca3} className="country-card">
                  <img 
                    src={country.flags.png} 
                    alt={country.name.common} 
                    onClick={() => navigate(`/country/${country.cca3}`)}
                  />
                  <div className="card-info">
                    <h4 onClick={() => navigate(`/country/${country.cca3}`)}>{country.name.common}</h4>
                    <p>📍 {country.region} • 👥 {country.population.toLocaleString()}</p>
                    
                    <div className="card-actions">
                      <button 
                        className={`action-btn ${isWished ? 'active-wish' : ''}`}
                        onClick={() => toggleBucketList(country.cca3)}
                      >
                        <MapPin size={16} /> Bucket List
                      </button>
                      <button 
                        className={`action-btn ${isVisited ? 'active-visit' : ''}`}
                        onClick={() => toggleVisitedList(country.cca3)}
                      >
                        <CheckCircle size={16} /> Visited
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* User Stats Side-Panel */}
        <div className="side-panel">
          <div className="panel-card">
            <h4>Your Wander Status</h4>
            <div className="stat-row">
              <span>Bucket List targets:</span>
              <strong>{bucketList.length}</strong>
            </div>
            <div className="stat-row">
              <span>Countries Visited:</span>
              <strong>{visitedList.length}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard