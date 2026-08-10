import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import ControlPanel from './components/ControlPanel';
import EventLog from './components/EventLog';
import SimulationResults from './components/SimulationResults';
import RiskChart from './components/RiskChart';
import { runSimulation, optimizeDefenses, getScenarios } from './services/api';

function App() {
    const [simulationResults, setSimulationResults] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [scenarios, setScenarios] = useState({});
    const [defenseConfig, setDefenseConfig] = useState({
        waf: 60,
        edr: 50,
        firewall: 70,
        iam: 55,
        encryption: 65,
        backup_strategy: 40,
        siem: 45,
        cdn: 30,
        email_filtering: 50,
        bandwidth: 80
    });
    const [budget, setBudget] = useState(1000000);
    const [eventLog, setEventLog] = useState([]);
    const [optimizedConfig, setOptimizedConfig] = useState(null);

    useEffect(() => {
        loadScenarios();
    }, []);

    const loadScenarios = async () => {
        try {
            const data = await getScenarios();
            setScenarios(data);
        } catch (error) {
            console.error('Error loading scenarios:', error);
        }
    };

    const handleRunSimulation = async () => {
        setIsLoading(true);
        setEventLog([]);
        
        try {
            const data = await runSimulation(defenseConfig, budget, 10);
            setSimulationResults(data);
            
            // Add events to log
            if (data.results && data.results.attack_log) {
                data.results.attack_log.forEach((attack, index) => {
                    setTimeout(() => {
                        setEventLog(prev => [...prev, {
                            id: index,
                            timestamp: new Date().toLocaleTimeString(),
                            message: `${attack.attack} - ${attack.success ? 'SUCCESSFUL' : 'BLOCKED'} - Loss: $${attack.loss.toLocaleString()}`,
                            type: attack.success ? 'danger' : 'success'
                        }]);
                    }, index * 500);
                });
            }
        } catch (error) {
            console.error('Error running simulation:', error);
            setEventLog(prev => [...prev, {
                id: Date.now(),
                timestamp: new Date().toLocaleTimeString(),
                message: 'Error running simulation: ' + error.message,
                type: 'danger'
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOptimize = async () => {
        setIsLoading(true);
        try {
            const data = await optimizeDefenses(defenseConfig, budget);
            setOptimizedConfig(data.optimized_config);
            
            setEventLog(prev => [...prev, {
                id: Date.now(),
                timestamp: new Date().toLocaleTimeString(),
                message: 'Defenses optimized! New configuration generated.',
                type: 'info'
            }]);
        } catch (error) {
            console.error('Error optimizing:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleApplyOptimized = () => {
        if (optimizedConfig) {
            setDefenseConfig(optimizedConfig);
            setOptimizedConfig(null);
            setEventLog(prev => [...prev, {
                id: Date.now(),
                timestamp: new Date().toLocaleTimeString(),
                message: 'Optimized defense configuration applied.',
                type: 'info'
            }]);
        }
    };

    const handleDefenseChange = (name, value) => {
        setDefenseConfig(prev => ({
            ...prev,
            [name]: parseInt(value)
        }));
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>🏦 Cyberwar Banking Defense</h1>
                <p>Financial Institution Security Simulation</p>
            </header>
            
            <main className="App-main">
                <div className="container">
                    <div className="left-panel">
                        <ControlPanel
                            defenseConfig={defenseConfig}
                            onDefenseChange={handleDefenseChange}
                            budget={budget}
                            onBudgetChange={setBudget}
                            onRunSimulation={handleRunSimulation}
                            onOptimize={handleOptimize}
                            isLoading={isLoading}
                            optimizedConfig={optimizedConfig}
                            onApplyOptimized={handleApplyOptimized}
                        />
                        <EventLog events={eventLog} />
                    </div>
                    
                    <div className="right-panel">
                        {simulationResults && (
                            <>
                                <Dashboard results={simulationResults} />
                                <RiskChart riskAssessment={simulationResults.risk_assessment} />
                                <SimulationResults results={simulationResults} />
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;