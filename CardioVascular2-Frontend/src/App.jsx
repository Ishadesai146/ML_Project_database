import React, { useState, useEffect } from 'react';
import { Activity, Heart, User, Ruler, Weight, ActivitySquare, AlertCircle, Droplet, Flame, Wine, PersonStanding, Moon, Sun } from 'lucide-react';
import MedicalInput from './components/MedicalInput';
import SelectGroup from './components/SelectGroup';
import { predictCardioRisk } from './api/predictionService';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    age: '',
    gender: 1,
    height: '',
    weight: '',
    ap_hi: '',
    ap_lo: '',
    cholesterol: 1,
    gluc: 1,
    smoke: 0,
    alco: 0,
    active: 1
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check saved preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.age || formData.age < 18 || formData.age > 100) newErrors.age = "Please enter a valid age (18 - 100).";
    if (!formData.height || formData.height < 100 || formData.height > 250) newErrors.height = "Height must be between 100 and 250 cm.";
    if (!formData.weight || formData.weight < 30 || formData.weight > 250) newErrors.weight = "Weight must be between 30 and 250 kg.";
    if (!formData.ap_hi || formData.ap_hi < 60 || formData.ap_hi > 250) newErrors.ap_hi = "Systolic BP must be between 60 and 250.";
    if (!formData.ap_lo || formData.ap_lo < 40 || formData.ap_lo > 180) newErrors.ap_lo = "Diastolic BP must be between 40 and 180.";
    if (formData.ap_hi && formData.ap_lo && Number(formData.ap_lo) >= Number(formData.ap_hi)) {
      newErrors.ap_lo = "Diastolic PB must be less than Systolic BP.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSelectChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setApiError(null);
    setResult(null);

    // Scroll to results right away for UX
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });

    try {
      const payload = {
        ...formData,
        age: parseInt(formData.age) * 365,
        height: parseInt(formData.height),
        weight: parseFloat(formData.weight),
        ap_hi: parseInt(formData.ap_hi),
        ap_lo: parseInt(formData.ap_lo)
      };

      const res = await predictCardioRisk(payload);
      setResult(res);
    } catch (err) {
      setApiError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-visuals">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
      </div>

      <header className="main-header">
        <div className="header-container">
          <a href="#" className="logo">
            <Heart className="heart-icon" /> CardioPredict
          </a>
          <div className="nav-actions">
            <a href="#form-section" className="predict-cta" onClick={(e) => {
              e.preventDefault();
              document.querySelector('#form-section').scrollIntoView({ behavior: 'smooth' });
            }}>Analyze Now</a>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <h1>Track Your Heart Health</h1>
        <p className="subtitle">Advanced cardiovascular assessment powered by Machine Learning.</p>
      </section>

      <div className="app-container">
        <main className="app-main">

          <section id="form-section" className="form-section card animate-fade-in">
            <h2>Patient Details</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <MedicalInput id="age" label="Age" type="number" icon={User} placeholder="e.g. 45" unit="Years" value={formData.age} onChange={handleChange} error={errors.age} />
                <SelectGroup id="gender" label="Gender" icon={User} options={[{ value: 2, label: 'Male' }, { value: 1, label: 'Female' }]} selectedValue={formData.gender} onChange={handleSelectChange} />
              </div>

              <div className="form-grid">
                <MedicalInput id="height" label="Height" type="number" icon={Ruler} placeholder="170" unit="cm" value={formData.height} onChange={handleChange} error={errors.height} />
                <MedicalInput id="weight" label="Weight" type="number" icon={Weight} placeholder="75.5" unit="kg" value={formData.weight} onChange={handleChange} error={errors.weight} step="0.1" />
              </div>

              <div className="form-grid">
                <MedicalInput id="ap_hi" label="Systolic BP" type="number" icon={ActivitySquare} placeholder="120" unit="mmHg" value={formData.ap_hi} onChange={handleChange} error={errors.ap_hi} />
                <MedicalInput id="ap_lo" label="Diastolic BP" type="number" icon={ActivitySquare} placeholder="80" unit="mmHg" value={formData.ap_lo} onChange={handleChange} error={errors.ap_lo} />
              </div>

              <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                <SelectGroup id="cholesterol" label="Cholesterol Level" icon={Droplet} options={[{ value: 1, label: 'Normal' }, { value: 2, label: 'Above Normal' }, { value: 3, label: 'Well Above' }]} selectedValue={formData.cholesterol} onChange={handleSelectChange} />
                <SelectGroup id="gluc" label="Glucose Level" icon={Activity} options={[{ value: 1, label: 'Normal' }, { value: 2, label: 'Above Normal' }, { value: 3, label: 'Well Above' }]} selectedValue={formData.gluc} onChange={handleSelectChange} />
              </div>

              <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  <SelectGroup id="smoke" label="Smoking" icon={Flame} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} selectedValue={formData.smoke} onChange={handleSelectChange} />
                  <SelectGroup id="alco" label="Alcohol Usage" icon={Wine} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} selectedValue={formData.alco} onChange={handleSelectChange} />
                  <SelectGroup id="active" label="Physical Activity" icon={PersonStanding} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} selectedValue={formData.active} onChange={handleSelectChange} />
                </div>
              </div>

              <button type="submit" className="glass-button" style={{ width: '100%', marginTop: '2rem' }} disabled={loading}>
                {loading ? 'Analyzing Data...' : 'Analyze Cardiovascular Risk'}
              </button>
            </form>
          </section>

          <aside id="resultSection" className="result-section card" style={{ height: 'fit-content', position: 'sticky', top: '6rem' }}>
            <h2>Prediction Result</h2>

            {!loading && !result && !apiError && (
              <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>
                <Heart size={48} color="var(--text-light)" style={{ margin: '0 auto 1rem' }} />
                <p style={{ color: "var(--text-light)" }}>Submit the form to view the prediction.</p>
              </div>
            )}

            {loading && (
              <div id="loading" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '1rem', color: 'var(--primary-color)', fontWeight: 600 }}>Analyzing Data...</p>
              </div>
            )}

            {apiError && (
              <div className="alert warning" style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', textAlign: 'left' }}>
                <AlertCircle size={24} style={{ flexShrink: 0 }} />
                <div>
                  <h4 style={{ marginBottom: '0.25rem', fontWeight: 700 }}>Connection Error</h4>
                  <p id="resultText">{apiError}</p>
                </div>
              </div>
            )}

            {result && !loading && (
              <div id="resultContent" className="animate-fade-in" style={{ textAlign: 'center' }}>
                <div id="resultBadge" className={`result-badge ${result.prediction === 1 ? 'high-risk' : 'low-risk'}`}>
                  {result.prediction === 1 ? 'High Risk Detected 🔴' : 'Low Risk 🟢'}
                </div>

                <p id="resultText" style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem auto', color: 'var(--text-main)' }}>
                  {result.prediction === 1
                    ? "The model suggests an elevated likelihood of cardiovascular concern. Please consult a healthcare professional."
                    : "The model suggests a low risk at this time. Maintain healthy habits!"}
                </p>

                {result.confidence && (
                  <div id="confidenceBox" className="confidence-box" style={{ marginBottom: '1.5rem', fontWeight: 700, color: 'var(--secondary-color)', fontSize: '1.2rem' }}>
                    Model Confidence: {result.confidence}%
                  </div>
                )}

                <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)', textAlign: 'left' }}>
                  <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '1px' }}>Clinical Snapshot</h4>
                  <ul className="feature-list" style={{ padding: 0 }}>
                    <li>
                      <span className="feat" style={{ color: 'var(--text-light)' }}>Blood Pressure:</span>
                      <span className="perc" style={{ color: 'var(--text-main)' }}>{formData.ap_hi}/{formData.ap_lo} mmHg</span>
                    </li>
                    <li>
                      <span className="feat" style={{ color: 'var(--text-light)' }}>Age / Gender:</span>
                      <span className="perc" style={{ color: 'var(--text-main)' }}>{formData.age} yrs / {formData.gender === 2 ? 'Male' : 'Female'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </aside>
        </main>
      </div>

      <footer className="app-footer">
        <p>CardioPredict © 2026. A Placement-level Machine Learning Project.</p>
        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', opacity: 0.6 }}>This application is for educational purposes and does not substitute professional medical advice.</p>
      </footer>
    </>
  );
}

export default App;
