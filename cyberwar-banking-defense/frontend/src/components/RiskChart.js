import React from 'react';
import { Radar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

const RiskChart = ({ riskAssessment }) => {
    if (!riskAssessment) return null;

    const data = {
        labels: ['Individual Risk', 'Systemic Risk', 'Regulatory Risk', 'Response Time', 'Detection Rate'],
        datasets: [
            {
                label: 'Risk Assessment',
                data: [
                    riskAssessment.individual_risk || 0,
                    riskAssessment.systemic_risk || 0,
                    riskAssessment.regulatory_risk || 0,
                    0.3,
                    0.7
                ],
                backgroundColor: 'rgba(0, 212, 255, 0.2)',
                borderColor: 'rgba(0, 212, 255, 0.8)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(0, 212, 255, 0.8)',
                pointBorderColor: '#fff',
                pointBorderWidth: 1,
            },
            {
                label: 'Target',
                data: [0.3, 0.3, 0.3, 0.5, 0.5],
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                borderColor: 'rgba(40, 167, 69, 0.5)',
                borderWidth: 1,
                borderDash: [5, 5],
                pointBackgroundColor: 'rgba(40, 167, 69, 0.3)',
                pointRadius: 3,
            }
        ]
    };

    const options = {
        scales: {
            r: {
                beginAtZero: true,
                max: 1,
                ticks: {
                    stepSize: 0.25,
                    color: '#8899bb',
                    backdropColor: 'transparent'
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                angleLines: {
                    color: 'rgba(255, 255, 255, 0.1)'
                },
                pointLabels: {
                    color: '#e0e0e0',
                    font: {
                        size: 12
                    }
                }
            }
        },
        plugins: {
            legend: {
                labels: {
                    color: '#e0e0e0',
                    font: {
                        size: 12
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#fff',
                bodyColor: '#e0e0e0',
                borderColor: 'rgba(0, 212, 255, 0.3)',
                borderWidth: 1
            }
        },
        responsive: true,
        maintainAspectRatio: true
    };

    return (
        <div className="risk-chart card">
            <div className="card-title">🎯 Risk Assessment Radar</div>
            <div style={{ height: '300px', padding: '10px' }}>
                <Radar data={data} options={options} />
            </div>
            <div style={{ marginTop: '10px', fontSize: '13px', color: '#8899bb', textAlign: 'center' }}>
                Overall Risk Score: {(riskAssessment.total_risk_score * 100).toFixed(1)}% - 
                Level: <span style={{ 
                    color: riskAssessment.risk_level === 'Critical' ? '#dc3545' :
                           riskAssessment.risk_level === 'High' ? '#ff6b6b' :
                           riskAssessment.risk_level === 'Medium' ? '#ffc107' :
                           riskAssessment.risk_level === 'Low' ? '#28a745' : '#17a2b8',
                    fontWeight: 'bold'
                }}>{riskAssessment.risk_level}</span>
            </div>
        </div>
    );
};

export default RiskChart;