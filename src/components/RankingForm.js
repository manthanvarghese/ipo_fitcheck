'use client';

import { useState } from 'react';
import styles from '../styles/RankingForm.module.css';

export default function RankingForm() {
  const [formData, setFormData] = useState({
    companyName: '',
    industry: 'Technology',
    issueSize: '',
    employees: '',
    region: 'US',
  });

  // Custom Weights State (0-10 scale)
  const [showWeights, setShowWeights] = useState(false);
  const [weights, setWeights] = useState({
    SCALE_TD: 5,
    SIZE_FIT: 5,
    INDUSTRY: 8, // Default high importance
    TEAM: 5,
    REPUTATION: 5,
    CULTURE: 2,
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleWeightChange = (key, value) => {
    setWeights(prev => ({ ...prev, [key]: Number(value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/rank', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, customWeights: weights }),
      });
      const data = await res.json();
      setResults(data.rankings);
    } catch (error) {
      console.error('Error ranking IBs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Company Details</h2>

        <div className={styles.field}>
          <label htmlFor="companyName">Company Name</label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
            placeholder="e.g. Acme Corp"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="industry">Industry</label>
          <select
            id="industry"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
          >
            <option value="Technology">Technology (Startup/Tech)</option>
            <option value="Finance">Finance (BFSI)</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Real Estate">Real Estate</option>
            <option value="Consumer">Consumer Goods</option>
            <option value="Energy">Energy</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="issueSize">Estimated Issue Size ($M)</label>
          <input
            type="number"
            id="issueSize"
            name="issueSize"
            value={formData.issueSize}
            onChange={handleChange}
            required
            placeholder="e.g. 50"
            min="0"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="employees">Number of Employees</label>
          <input
            type="number"
            id="employees"
            name="employees"
            value={formData.employees}
            onChange={handleChange}
            required
            placeholder="e.g. 500"
            min="0"
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="region">Preferred IPO Region</label>
          <select
            id="region"
            name="region"
            value={formData.region}
            onChange={handleChange}
          >
            <option value="US">North America (US/Canada)</option>
            <option value="EU">Europe</option>
            <option value="APAC">Asia Pacific</option>
          </select>
        </div>

        {/* Custom Weighting Section */}
        <div className={styles.diveDeeper}>
          <button
            type="button"
            className={styles.toggleButton}
            onClick={() => setShowWeights(!showWeights)}
          >
            {showWeights ? 'Hide Customization' : '🌊 Dive Deeper (Customize Weights)'}
          </button>

          {showWeights && (
            <div className={styles.slidersContainer}>
              <p className={styles.sliderInfo}>Adjust the importance of each factor (0-10)</p>

              <div className={styles.sliderGroup}>
                <label>Industry Fit ({weights.INDUSTRY})</label>
                <input
                  type="range" min="0" max="10" step="1"
                  value={weights.INDUSTRY}
                  onChange={(e) => handleWeightChange('INDUSTRY', e.target.value)}
                />
              </div>

              <div className={styles.sliderGroup}>
                <label>Team Experience ({weights.TEAM})</label>
                <input
                  type="range" min="0" max="10" step="1"
                  value={weights.TEAM}
                  onChange={(e) => handleWeightChange('TEAM', e.target.value)}
                />
              </div>

              <div className={styles.sliderGroup}>
                <label>Dead Size Fit ({weights.SIZE_FIT})</label>
                <input
                  type="range" min="0" max="10" step="1"
                  value={weights.SIZE_FIT}
                  onChange={(e) => handleWeightChange('SIZE_FIT', e.target.value)}
                />
              </div>

              <div className={styles.sliderGroup}>
                <label>Scale & Track Record ({weights.SCALE_TD})</label>
                <input
                  type="range" min="0" max="10" step="1"
                  value={weights.SCALE_TD}
                  onChange={(e) => handleWeightChange('SCALE_TD', e.target.value)}
                />
              </div>

              <div className={styles.sliderGroup}>
                <label>Reputation ({weights.REPUTATION})</label>
                <input
                  type="range" min="0" max="10" step="1"
                  value={weights.REPUTATION}
                  onChange={(e) => handleWeightChange('REPUTATION', e.target.value)}
                />
              </div>
              <div className={styles.sliderGroup}>
                <label>Culture ({weights.CULTURE})</label>
                <input
                  type="range" min="0" max="10" step="1"
                  value={weights.CULTURE}
                  onChange={(e) => handleWeightChange('CULTURE', e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        <button type="submit" className={styles.submitButton} disabled={loading}>
          {loading ? 'Analyzing...' : 'Rank Investment Banks'}
        </button>
      </form>

      {results && (
        <div className={styles.results}>
          <h3>Top Recommended Investment Banks</h3>
          <ul className={styles.rankingList}>
            {results.map((ib, index) => (
              <li key={index} className={styles.rankingItem}>
                <span className={styles.rank}>#{index + 1}</span>
                <span className={styles.ibName}>{ib.name}</span>
                <span className={styles.score}>Score: {ib.score}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
