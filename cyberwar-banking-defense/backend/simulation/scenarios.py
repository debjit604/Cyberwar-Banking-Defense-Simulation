import yaml
import os
from pathlib import Path

SCENARIO_DIR = Path(__file__).resolve().parent.parent.parent / 'scenarios'

def load_scenarios():
    scenarios = {}
    scenario_files = {
        'ddos': 'ddos.yaml',
        'ransomware': 'ransomware.yaml',
        'data_breach': 'data_breach.yaml'
    }
    
    for key, filename in scenario_files.items():
        filepath = SCENARIO_DIR / filename
        if filepath.exists():
            with open(filepath, 'r') as f:
                scenarios[key] = yaml.safe_load(f)
        else:
            scenarios[key] = get_default_scenario(key)
    
    return scenarios

def get_default_scenario(scenario_type):
    defaults = {
        'ddos': {
            'name': 'DDoS Attack',
            'base_success_rate': 0.5,
            'avg_recovery_cost': 250000,
            'days_of_downtime': 2,
            'risk_modifier': {
                'waf': 0.6,
                'bandwidth': 0.4,
                'cdn': 0.5
            }
        },
        'ransomware': {
            'name': 'Ransomware Attack',
            'base_success_rate': 0.6,
            'avg_recovery_cost': 500000,
            'days_of_downtime': 5,
            'risk_modifier': {
                'edr': 0.7,
                'backup_strategy': 0.8,
                'email_filtering': 0.5
            }
        },
        'data_breach': {
            'name': 'Data Breach',
            'base_success_rate': 0.4,
            'avg_recovery_cost': 1000000,
            'days_of_downtime': 3,
            'risk_modifier': {
                'iam': 0.6,
                'encryption': 0.7,
                'siem': 0.5
            }
        }
    }
    return defaults.get(scenario_type, {})