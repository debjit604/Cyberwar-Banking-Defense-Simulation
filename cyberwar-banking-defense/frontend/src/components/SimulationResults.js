import React from 'react';
import './SimulationResults.css';

const SimulationResults = ({ results }) => {
    if (!results || !results.results || !results.results.attack_log) return null;

    const { attack_log } = results.results;
    const successfulAttacks = attack_log.filter(a => a.success);
    const blockedAttacks = attack_log.filter(a => !a.success);

    return (
        <div className="simulation-results card">
            <div className="card-title">📈 Attack Details</div>
            
            <div className="attack-stats">
                <div className="stat-item">
                    <span className="stat-label">Total Attacks</span>
                    <span className="stat-value">{attack_log.length}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Successful</span>
                    <span className="stat-value" style={{ color: '#dc3545' }}>
                        {successfulAttacks.length}
                    </span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Blocked</span>
                    <span className="stat-value" style={{ color: '#28a745' }}>
                        {blockedAttacks.length}
                    </span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Success Rate</span>
                    <span className="stat-value" style={{ 
                        color: successfulAttacks.length / attack_log.length > 0.5 ? '#dc3545' : '#28a745'
                    }}>
                        {((successfulAttacks.length / attack_log.length) * 100).toFixed(1)}%
                    </span>
                </div>
            </div>

            <div className="attack-list">
                <div className="attack-list-header">
                    <span>Attack Type</span>
                    <span>Status</span>
                    <span>Loss</span>
                    <span>Success Rate</span>
                </div>
                {attack_log.map((attack, index) => (
                    <div key={index} className={`attack-row ${attack.success ? 'success' : 'blocked'}`}>
                        <span>{attack.attack}</span>
                        <span className={attack.success ? 'text-danger' : 'text-success'}>
                            {attack.success ? '❌ Breach' : '✅ Blocked'}
                        </span>
                        <span>${attack.loss.toLocaleString()}</span>
                        <span>{((attack.success_rate_calculated || 0) * 100).toFixed(1)}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SimulationResults;