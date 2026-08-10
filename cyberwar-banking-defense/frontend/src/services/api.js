import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const runSimulation = async (defenseConfig, budget, numRounds = 10) => {
    try {
        const response = await api.post('/run_simulation/', {
            defense_config: defenseConfig,
            budget: budget,
            num_rounds: numRounds
        });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error.message;
    }
};

export const optimizeDefenses = async (currentConfig, budget) => {
    try {
        const response = await api.post('/optimize/', {
            current_config: currentConfig,
            budget: budget
        });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error.message;
    }
};

export const getScenarios = async () => {
    try {
        const response = await api.get('/scenarios/');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error.message;
    }
};

export const getSimulationHistory = async () => {
    try {
        const response = await api.get('/history/');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error.message;
    }
};

export const getSimulationDetail = async (simulationId) => {
    try {
        const response = await api.get(`/simulation/${simulationId}/`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error.message;
    }
};

export const quickSimulate = async () => {
    try {
        const response = await api.post('/quick_simulate/');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error.message;
    }
};