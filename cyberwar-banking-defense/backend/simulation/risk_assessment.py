import numpy as np

class RiskAssessor:
    def __init__(self):
        self.systemic_risk_factors = {
            'interconnectedness': 0.3,
            'market_impact': 0.25,
            'regulatory_risk': 0.25,
            'reputational_risk': 0.2
        }
    
    def assess_risk(self, simulation_results, attack_log):
        # Calculate individual risk
        individual_risk = self.calculate_individual_risk(attack_log)
        
        # Calculate systemic risk
        systemic_risk = self.calculate_systemic_risk(simulation_results)
        
        # Calculate regulatory risk
        regulatory_risk = self.calculate_regulatory_risk(attack_log)
        
        total_risk_score = (
            individual_risk * 0.4 +
            systemic_risk * 0.35 +
            regulatory_risk * 0.25
        )
        
        return {
            'total_risk_score': round(total_risk_score, 3),
            'individual_risk': round(individual_risk, 3),
            'systemic_risk': round(systemic_risk, 3),
            'regulatory_risk': round(regulatory_risk, 3),
            'risk_level': self.get_risk_level(total_risk_score)
        }
    
    def calculate_individual_risk(self, attack_log):
        if not attack_log:
            return 0.5
        
        successful_attacks = sum(1 for attack in attack_log if attack['success'])
        total_attacks = len(attack_log)
        success_rate = successful_attacks / total_attacks if total_attacks > 0 else 0
        
        # Weighted risk based on attack severity
        severity_weights = {
            'DDoS Attack': 0.3,
            'Ransomware Attack': 0.35,
            'Data Breach': 0.35
        }
        
        weighted_risk = 0
        for attack in attack_log:
            severity = severity_weights.get(attack['attack'], 0.33)
            if attack['success']:
                weighted_risk += severity * 1.2
            else:
                weighted_risk += severity * 0.2
        
        weighted_risk = weighted_risk / total_attacks if total_attacks > 0 else 0.5
        
        # Combine with success rate
        individual_risk = (success_rate * 0.6 + weighted_risk * 0.4)
        return min(individual_risk, 1.0)
    
    def calculate_systemic_risk(self, simulation_results):
        # Systemic risk increases with total loss
        total_loss = simulation_results.get('total_loss', 0)
        
        # Normalize loss to a risk score
        if total_loss > 2000000:
            systemic_risk = 0.9
        elif total_loss > 1000000:
            systemic_risk = 0.7
        elif total_loss > 500000:
            systemic_risk = 0.5
        elif total_loss > 200000:
            systemic_risk = 0.3
        else:
            systemic_risk = 0.1
        
        # Add interconnectedness factor
        interconnectedness = self.systemic_risk_factors['interconnectedness']
        systemic_risk = systemic_risk * (1 + interconnectedness)
        
        return min(systemic_risk, 1.0)
    
    def calculate_regulatory_risk(self, attack_log):
        # Regulatory risk increases with data breaches
        data_breaches = sum(1 for attack in attack_log 
                           if attack['attack'] == 'Data Breach' and attack['success'])
        
        if data_breaches >= 3:
            regulatory_risk = 0.9
        elif data_breaches >= 2:
            regulatory_risk = 0.7
        elif data_breaches >= 1:
            regulatory_risk = 0.4
        else:
            regulatory_risk = 0.1
        
        # Add factor for ransomware (regulatory reporting)
        ransomware_count = sum(1 for attack in attack_log 
                              if attack['attack'] == 'Ransomware Attack' and attack['success'])
        
        if ransomware_count >= 2:
            regulatory_risk = min(regulatory_risk + 0.2, 1.0)
        
        return regulatory_risk
    
    def get_risk_level(self, risk_score):
        if risk_score >= 0.8:
            return 'Critical'
        elif risk_score >= 0.6:
            return 'High'
        elif risk_score >= 0.4:
            return 'Medium'
        elif risk_score >= 0.2:
            return 'Low'
        else:
            return 'Minimal'