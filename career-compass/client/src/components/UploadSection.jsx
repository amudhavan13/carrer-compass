import React from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, Send } from 'lucide-react';

const UploadSection = ({ onAnalyze, isLoading }) => {
    const [jobDescription, setJobDescription] = React.useState('');
    const [file, setFile] = React.useState(null);

    const handleFileChange = (e) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (file && jobDescription) {
            onAnalyze(file, jobDescription);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel"
            style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}
        >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#e2e8f0' }}>
                        Job Description
                    </label>
                    <textarea
                        className="input-field"
                        rows="6"
                        placeholder="Paste the job description here..."
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        required
                        style={{ resize: 'vertical' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#e2e8f0' }}>
                        Your Resume (PDF)
                    </label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            id="resume-upload"
                            style={{ display: 'none' }}
                        />
                        <label
                            htmlFor="resume-upload"
                            className="input-field"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                cursor: 'pointer',
                                background: file ? 'rgba(59, 130, 246, 0.1)' : 'rgba(15, 23, 42, 0.6)',
                                borderColor: file ? '#3b82f6' : 'rgba(255, 255, 255, 0.1)',
                                borderStyle: 'dashed'
                            }}
                        >
                            <Upload size={20} color={file ? '#3b82f6' : '#94a3b8'} />
                            <span style={{ color: file ? '#e2e8f0' : '#94a3b8' }}>
                                {file ? file.name : "Click to upload PDF resume"}
                            </span>
                        </label>
                    </div>
                </div>

                <button
                    type="submit"
                    className="primary-btn"
                    disabled={isLoading || !file || !jobDescription}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        opacity: (isLoading || !file || !jobDescription) ? 0.7 : 1
                    }}
                >
                    {isLoading ? 'Analyzing...' : (
                        <>
                            Analyze Fit <Send size={18} />
                        </>
                    )}
                </button>

            </form>
        </motion.div>
    );
};

export default UploadSection;
