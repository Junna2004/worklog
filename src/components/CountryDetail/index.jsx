import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, MapPin, CheckCircle } from 'lucide-react';
import './index.css'

const  CountryDetail=({ bucketList, visitedList, toggleBucketList, toggleVisitedList }) =>{
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => {
        if (!res.ok) throw new Error('Country code breakdown fetch anomaly.');
        return res.json();
      })
      .then((data) => {
        setCountry(data[0]);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [code]);

  if (loading) return <div className="loader">Rendering isolated geography data...</div>;
  if (error) return <div className="error-view">{error}</div>;

  const isWished = bucketList.includes(country.cca3);
  const isVisited = visitedList.includes(country.cca3);

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back to Exploration Hub
      </button>

      <div className="detail-card">
        <img src={country.flags.svg} alt={country.name.common} className="detail-flag" />
        
        <div className="detail-info">
          <h2>{country.name.official} ({country.name.common})</h2>
          <p className="region-tag">🗺️ {country.subregion || country.region}</p>

          <div className="specs-grid">
            <div className="spec-item"><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</div>
            <div className="spec-item"><strong>Population:</strong> {country.population.toLocaleString()}</div>
            <div className="spec-item"><strong>Area:</strong> {country.area.toLocaleString()} km²</div>
            <div className="spec-item">
              <strong>Languages:</strong> {country.languages ? Object.values(country.languages).join(', ') : 'N/A'}
            </div>
          </div>

          <div className="detail-actions">
            <button 
              className={`detail-action-btn wish ${isWished ? 'active' : ''}`}
              onClick={() => toggleBucketList(country.cca3)}
            >
              <MapPin size={18} /> {isWished ? 'Remove from Bucket List' : 'Add to Bucket List'}
            </button>
            <button 
              className={`detail-action-btn visit ${isVisited ? 'active' : ''}`}
              onClick={() => toggleVisitedList(country.cca3)}
            >
              <CheckCircle size={18} /> {isVisited ? 'Mark Untraveled' : 'Mark as Visited'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default CountryDetail