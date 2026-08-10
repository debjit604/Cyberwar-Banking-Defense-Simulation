from rest_framework import serializers
from simulation.models import SimulationRun, AttackLog

class AttackLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttackLog
        fields = ['id', 'attack_name', 'success', 'loss', 'timestamp']

class SimulationRunSerializer(serializers.ModelSerializer):
    attack_logs = AttackLogSerializer(many=True, read_only=True, source='attacklog_set')
    
    class Meta:
        model = SimulationRun
        fields = ['id', 'timestamp', 'budget', 'defense_config', 'results', 
                 'risk_score', 'total_loss', 'attack_logs']

class SimulationRequestSerializer(serializers.Serializer):
    budget = serializers.FloatField(default=1000000)
    defense_config = serializers.DictField(child=serializers.FloatField())
    num_rounds = serializers.IntegerField(default=10, min_value=1, max_value=100)
    
class OptimizeRequestSerializer(serializers.Serializer):
    budget = serializers.FloatField(default=1000000)
    current_config = serializers.DictField(child=serializers.FloatField())