import React, { useState } from 'react';
import axios from 'axios';
import UploadSection from './components/UploadSection';
import ResultsSection from './components/ResultsSection';
import { Compass } from 'lucide-react';

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (resumeFile, jobDescription) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('jobDescription', jobDescription);

    try {
      // Assuming backend is running on localhost:5000
      const response = await axios.post('http://localhost:5002/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (error) {
      console.error('Error analyzing resume:', error);
      alert('Failed to analyze resume. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="App">
      <header style={{ marginBottom: '3rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '1rem'
        }}>
          <Compass size={48} color="#60a5fa" />
          <h1 style={{ margin: 0, fontSize: '2.5rem' }}>Career Compass</h1>
        </div>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', color: '#94a3b8' }}>
          Navigate your career path with AI-powered resume analysis.
        </p>
      </header>

      <main>
        {!result ? (
          <UploadSection onAnalyze={handleAnalyze} isLoading={isLoading} />
        ) : (
          <ResultsSection result={result} onReset={handleReset} />
        )}
      </main>

      <footer style={{ marginTop: '4rem', color: '#64748b', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} Career Compass. Powered by Gemini AI.</p>
      </footer>
    </div>
  );
}

export default App;
