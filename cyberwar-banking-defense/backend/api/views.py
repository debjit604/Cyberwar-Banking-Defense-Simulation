from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from simulation.engine import AttackSimulator
from simulation.risk_assessment import RiskAssessor
from simulation.models import SimulationRun, AttackLog
from .serializers import (
    SimulationRequestSerializer, 
    OptimizeRequestSerializer,
    SimulationRunSerializer
)

@api_view(['POST'])
def run_simulation(request):
    serializer = SimulationRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    defense_config = data['defense_config']
    budget = data['budget']
    num_rounds = data['num_rounds']
    
    # Run simulation
    simulator = AttackSimulator(defense_config, budget)
    results = simulator.run_simulation(num_rounds)
    
    # Assess risk
    risk_assessor = RiskAssessor()
    risk_assessment = risk_assessor.assess_risk(results, results['attack_log'])
    
    # Create simulation run in database
    simulation_run = SimulationRun.objects.create(
        budget=budget,
        defense_config=defense_config,
        results=results,
        risk_score=risk_assessment['total_risk_score'],
        total_loss=results['total_loss']
    )
    
    # Create attack logs
    for attack in results['attack_log']:
        AttackLog.objects.create(
            simulation_run=simulation_run,
            attack_name=attack['attack'],
            success=attack['success'],
            loss=attack['loss']
        )
    
    response_data = {
        'simulation_id': simulation_run.id,
        'results': results,
        'risk_assessment': risk_assessment
    }
    
    return Response(response_data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
def optimize_defenses(request):
    serializer = OptimizeRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    current_config = data['current_config']
    budget = data['budget']
    
    simulator = AttackSimulator(current_config, budget)
    optimized_config = simulator.optimize_defenses()
    
    return Response({
        'original_config': current_config,
        'optimized_config': optimized_config,
        'budget': budget
    })

@api_view(['GET'])
def get_scenarios(request):
    from simulation.scenarios import load_scenarios
    scenarios = load_scenarios()
    return Response(scenarios)

@api_view(['GET'])
def get_simulation_history(request):
    simulations = SimulationRun.objects.all().order_by('-timestamp')[:50]
    serializer = SimulationRunSerializer(simulations, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def get_simulation_detail(request, simulation_id):
    try:
        simulation = SimulationRun.objects.get(id=simulation_id)
        serializer = SimulationRunSerializer(simulation)
        return Response(serializer.data)
    except SimulationRun.DoesNotExist:
        return Response(
            {'error': 'Simulation not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['POST'])
def quick_simulate(request):
    # Quick simulation with default parameters
    defense_config = {
        'waf': 60,
        'edr': 50,
        'firewall': 70,
        'iam': 55,
        'encryption': 65,
        'backup_strategy': 40,
        'siem': 45,
        'cdn': 30,
        'email_filtering': 50,
        'bandwidth': 80
    }
    
    simulator = AttackSimulator(defense_config, 1000000)
    results = simulator.run_simulation(10)
    
    return Response({
        'defense_config': defense_config,
        'results': results,
        'total_loss': results['total_loss']
    })