from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/metrics/', views.api_metrics, name='api_metrics'),
    path('api/services/', views.api_services, name='api_services'),
    path('api/containers/', views.api_containers, name='api_containers'),
    path('api/security/', views.api_security, name='api_security'),
]