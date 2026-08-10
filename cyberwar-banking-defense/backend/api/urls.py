from django.urls import path
from . import views

urlpatterns = [
    path('run_simulation/', views.run_simulation, name='run_simulation'),
    path('optimize/', views.optimize_defenses, name='optimize_defenses'),
    path('scenarios/', views.get_scenarios, name='get_scenarios'),
    path('history/', views.get_simulation_history, name='simulation_history'),
    path('simulation/<int:simulation_id>/', views.get_simulation_detail, name='simulation_detail'),
    path('quick_simulate/', views.quick_simulate, name='quick_simulate'),
]