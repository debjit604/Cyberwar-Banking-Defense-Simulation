from django.db import models

class SimulationRun(models.Model):
    timestamp = models.DateTimeField(auto_now_add=True)
    budget = models.FloatField()
    defense_config = models.JSONField()
    results = models.JSONField()
    risk_score = models.FloatField()
    total_loss = models.FloatField()
    
    def __str__(self):
        return f"Simulation {self.id} - {self.timestamp}"

class AttackLog(models.Model):
    simulation_run = models.ForeignKey(SimulationRun, on_delete=models.CASCADE)
    attack_name = models.CharField(max_length=100)
    success = models.BooleanField()
    loss = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.attack_name} - {'Success' if self.success else 'Failed'}"