import random
import numpy as np
from .scenarios import load_scenarios

class AttackSimulator:
    def __init__(self, defense_config, budget=1000000):
        self.defense_config = defense_config
        self.budget = budget
        self.scenarios = load_scenarios()
        self.attack_log = []
        self.total_loss = 0
        
    def run_simulation(self, num_rounds=10):
        self.attack_log = []
        self.total_loss = 0
        
        for round_num in range(num_rounds):
            # Select a random attack scenario
            attack_key = random.choice(list(self.scenarios.keys()))
            scenario = self.scenarios[attack_key]
            
            result = self.simulate_attack(scenario)
            self.attack_log.append(result)
            self.total_loss += result['loss']
            
        return {
            'total_loss': self.total_loss,
            'attack_log': self.attack_log,
            'average_loss': self.total_loss / num_rounds if num_rounds > 0 else 0
        }
    
    def simulate_attack(self, scenario):
        base_success_rate = scenario['base_success_rate']
        attack_name = scenario['name']
        
        # Calculate defense effectiveness
        defense_reduction = 0
        risk_modifiers = scenario.get('risk_modifier', {})
        
        for defense_name, effectiveness in risk_modifiers.items():
            if defense_name in self.defense_config:
                defense_level = self.defense_config[defense_name] / 100.0
                defense_reduction += effectiveness * defense_level
        
        # Cap the reduction
        defense_reduction = min(defense_reduction, 0.95)
        
        # Calculate final success rate
        success_rate = base_success_rate * (1 - defense_reduction)
        
        # Add some randomness
        success_rate = success_rate * random.uniform(0.8, 1.2)
        success_rate = max(0, min(success_rate, 1.0))
        
        # Determine if attack succeeds
        roll = random.random()
        success = roll < success_rate
        
        # Calculate loss
        if success:
            base_loss = scenario['avg_recovery_cost']
            # Add random variation
            loss = base_loss * random.uniform(0.8, 1.5)
            # Add downtime cost
            downtime_cost = scenario.get('days_of_downtime', 1) * 50000
            loss += downtime_cost
        else:
            # Failed attack still costs some cleanup
            loss = scenario['avg_recovery_cost'] * random.uniform(0.05, 0.15)
        
        return {
            'attack': attack_name,
            'success': success,
            'loss': round(loss, 2),
            'success_rate_calculated': round(success_rate, 3),
            'defense_reduction': round(defense_reduction, 3)
        }
    
    def optimize_defenses(self):
        # Simulated annealing optimization
        current_config = self.defense_config.copy()
        current_score = self.evaluate_config(current_config)
        
        best_config = current_config.copy()
        best_score = current_score
        
        defense_names = list(self.defense_config.keys())
        temperature = 100
        cooling_rate = 0.95
        
        for iteration in range(100):
            if temperature < 1:
                break
                
            # Mutate config
            new_config = current_config.copy()
            defense_to_change = random.choice(defense_names)
            change = random.uniform(-20, 20)
            new_config[defense_to_change] = max(0, min(100, new_config[defense_to_change] + change))
            
            # Evaluate new config
            new_score = self.evaluate_config(new_config)
            
            # Accept or reject
            if new_score > current_score:
                current_config = new_config
                current_score = new_score
            elif random.random() < np.exp((new_score - current_score) / temperature):
                current_config = new_config
                current_score = new_score
            
            if current_score > best_score:
                best_config = current_config.copy()
                best_score = current_score
            
            temperature *= cooling_rate
        
        return best_config
    
    def evaluate_config(self, config):
        # Run a quick simulation to evaluate
        temp_simulator = AttackSimulator(config, self.budget)
        result = temp_simulator.run_simulation(num_rounds=5)
        
        # Score based on low loss and high success prevention
        # Lower loss = higher score
        score = 1000000 - result['total_loss']
        # Penalize for not using full budget
        score -= (self.budget - sum(self.defense_config.values()) * 10000)
        
        return max(score, 0)