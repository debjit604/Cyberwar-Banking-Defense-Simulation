import React from 'react';
import './Dashboard.css';

const Dashboard = ({ results }) => {
    if (!results) return null;

    const { risk_assessment, results: simulationResults } = results;
    const totalLoss = simulationResults?.total_loss || 0;
    const averageLoss = simulationResults?.average_loss || 0;
    const riskScore = risk_assessment?.total_risk_score || 0;
    const riskLevel = risk_assessment?.risk_level || 'Unknown';

    const metrics = [
        {
            label: 'Total Loss',
            value: `$${totalLoss.toLocaleString()}`,
            color: totalLoss > 1000000 ? '#dc3545' : '#28a745'
        },
        {
            label: 'Average Loss per Attack',
            value: `$${averageLoss.toLocaleString()}`,
            color: averageLoss > 100000 ? '#ffc107' : '#28a745'
        },
        {
            label: 'Risk Score',
            value: (riskScore * 100).toFixed(1) + '%',
            color: riskScore > 0.6 ? '#dc3545' : riskScore > 0.3 ? '#ffc107' : '#28a745'
        },
        {
            label: 'Risk Level',
            value: riskLevel,
            color: riskLevel === 'Critical' ? '#dc3545' : 
                   riskLevel === 'High' ? '#ff6b6b' :
                   riskLevel === 'Medium' ? '#ffc107' :
                   riskLevel === 'Low' ? '#28a745' : '#17a2b8'
        }
    ];

    return (
        <div className="dashboard">
            <div className="card">
                <div className="card-title">📊 Performance Dashboard</div>
                <div className="metrics-grid">
                    {metrics.map((metric, index) => (
                        <div key={index} className="metric-item">
                            <div className="metric-label">{metric.label}</div>
                            <div className="metric-value" style={{ color: metric.color }}>
                                {metric.value}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;