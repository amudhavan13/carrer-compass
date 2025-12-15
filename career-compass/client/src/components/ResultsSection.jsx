import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, Lightbulb, ArrowLeft } from 'lucide-react';

const ResultsSection = ({ result, onReset }) => {
    const { matchScore, gapAnalysis, actionableTip } = result;

    // Determine score color
    const getScoreColor = (score) => {
        if (score >= 8) return '#10b981'; // Green
        if (score >= 5) return '#f59e0b'; // Amber
        return '#ef4444'; // Red
    };

    const scoreColor = getScoreColor(matchScore);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel"
            style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', margin: 0, color: 'white' }}>Analysis Results</h2>
                <button onClick={onReset} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ArrowLeft size={20} /> New Analysis
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>

                {/* Match Score Card */}
                <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
                    <h3 style={{ color: '#94a3b8', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Match Score</h3>
                    <div style={{
                        fontSize: '4rem',
                        fontWeight: 700,
                        color: scoreColor,
                        textShadow: `0 0 20px ${scoreColor}40`,
                        margin: '1rem 0'
                    }}>
                        {matchScore}/10
                    </div>
                    <p style={{ margin: 0 }}>
                        {matchScore >= 8 ? "Excellent Match!" : matchScore >= 5 ? "Good Potential" : "Needs Improvement"}
                    </p>
                </div>

                {/* Actionable Tip Card */}
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '1.5rem', borderRadius: '12px' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa', fontSize: '1.1rem', marginTop: 0 }}>
                        <Lightbulb size={20} /> Top Recommendation
                    </h3>
                    <p style={{ color: '#e2e8f0', lineHeight: '1.6' }}>
                        {actionableTip}
                    </p>
                </div>

            </div>

            {/* Gap Analysis */}
            <div style={{ marginTop: '2rem' }}>
                <h3 style={{ color: 'white', marginBottom: '1rem' }}>Gap Analysis & Recommendations</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {gapAnalysis.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            style={{
                                background: 'rgba(15, 23, 42, 0.4)',
                                padding: '1rem',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '12px'
                            }}
                        >
                            <AlertTriangle size={20} color="#f59e0b" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span style={{ color: '#cbd5e1' }}>{item}</span>
                        </motion.div>
                    ))}
                    {gapAnalysis.length === 0 && (
                        <div style={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            padding: '1rem',
                            borderRadius: '8px',
                            color: '#10b981',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}>
                            <CheckCircle size={20} /> No significant gaps found!
                        </div>
                    )}
                </div>
            </div>

        </motion.div>
    );
};

export default ResultsSection;
