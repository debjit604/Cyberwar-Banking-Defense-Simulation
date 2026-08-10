import React from 'react';
import './ControlPanel.css';

const ControlPanel = ({ 
    defenseConfig, 
    onDefenseChange, 
    budget, 
    onBudgetChange,
    onRunSimulation,
    onOptimize,
    isLoading,
    optimizedConfig,
    onApplyOptimized
}) => {
    const defenseNames = {
        waf: 'WAF Protection',
        edr: 'EDR Solution',
        firewall: 'Firewall',
        iam: 'IAM System',
        encryption: 'Encryption',
        backup_strategy: 'Backup Strategy',
        siem: 'SIEM Platform',
        cdn: 'CDN Protection',
        email_filtering: 'Email Filtering',
        bandwidth: 'Bandwidth Capacity'
    };

    const defenseDescriptions = {
        waf: 'Web Application Firewall',
        edr: 'Endpoint Detection & Response',
        firewall: 'Network Firewall',
        iam: 'Identity & Access Management',
        encryption: 'Data Encryption',
        backup_strategy: 'Backup & Recovery',
        siem: 'Security Information & Event Management',
        cdn: 'Content Delivery Network',
        email_filtering: 'Email Security Filtering',
        bandwidth: 'Network Bandwidth'
    };

    const totalSpent = Object.values(defenseConfig).reduce((sum, val) => sum + (val * 10000), 0);

    return (
        <div className="control-panel card">
            <div className="card-title">🎮 Defense Control Center</div>
            
            <div className="budget-section">
                <label>Total Budget: ${budget.toLocaleString()}</label>
                <input 
                    type="range" 
                    min="500000" 
                    max="5000000" 
                    step="100000"
                    value={budget}
                    onChange={(e) => onBudgetChange(parseInt(e.target.value))}
                />
                <div className="budget-used">
                    Used: ${totalSpent.toLocaleString()} 
                    ({((totalSpent / budget) * 100).toFixed(1)}%)
                </div>
                {totalSpent > budget && (
                    <div className="budget-warning">⚠️ Over budget! Reduce allocations.</div>
                )}
            </div>

            <div className="defenses-grid">
                {Object.keys(defenseConfig).map((key) => (
                    <div key={key} className="defense-item">
                        <div className="defense-header">
                            <span className="defense-name">{defenseNames[key]}</span>
                            <span className="defense-value">{defenseConfig[key]}%</span>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={defenseConfig[key]}
                            onChange={(e) => onDefenseChange(key, e.target.value)}
                        />
                        <div className="defense-description">{defenseDescriptions[key]}</div>
                        <div className="defense-cost">
                            Cost: ${(defenseConfig[key] * 10000).toLocaleString()}
                        </div>
                    </div>
                ))}
            </div>

            <div className="action-buttons">
                <button 
                    onClick={onRunSimulation} 
                    disabled={isLoading || totalSpent > budget}
                    className="primary"
                >
                    {isLoading ? '⏳ Running...' : '🚀 Run Simulation'}
                </button>
                <button 
                    onClick={onOptimize} 
                    disabled={isLoading}
                    className="secondary"
                >
                    🔧 Optimize Defenses
                </button>
                {optimizedConfig && (
                    <button 
                        onClick={onApplyOptimized} 
                        className="success"
                    >
                        ✅ Apply Optimized Config
                    </button>
                )}
            </div>
        </div>
    );
};

export default ControlPanel;