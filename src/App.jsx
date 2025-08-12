import React, { useState } from 'react';

function App() {
  const [resumeText, setResumeText] = useState('');
  const [improvedResume, setImprovedResume] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setImprovedResume('');

    try {
      const response = await fetch('http://localhost:8080/api/resume/improve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeText }),
      });

      if (!response.ok) {
        throw new Error('Something went wrong!');
      }

      const data = await response.json();
      setImprovedResume(data.improvedResume);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20, fontFamily: 'Arial' }}>
      <h2>Resume Improver</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          rows={8}
          placeholder="Paste your resume text here"
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          style={{ width: '100%', fontSize: 16, padding: 10 }}
          required
        />
        <button type="submit" disabled={loading} style={{ marginTop: 10, padding: '10px 20px' }}>
          {loading ? 'Improving...' : 'Improve Resume'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {improvedResume && (
        <div style={{ marginTop: 20 }}>
          <h3>Improved Resume:</h3>
          <pre style={{ whiteSpace: 'pre-wrap', backgroundColor: '#f0f0f0', padding: 10 }}>
            {improvedResume}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
