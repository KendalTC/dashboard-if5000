from django.shortcuts import render
from django.http import JsonResponse
from .utils import get_system_metrics, get_services_status, get_containers

def index(request):
    return render(request, 'servicios/index.html')

def api_metrics(request):
    try:
        metrics = get_system_metrics()
        return JsonResponse({'ok': True, 'data': metrics})
    except Exception as e:
        return JsonResponse({'ok': False, 'error': str(e)})

def api_services(request):
    try:
        services = get_services_status()
        return JsonResponse({'ok': True, 'data': services})
    except Exception as e:
        return JsonResponse({'ok': False, 'error': str(e)})

def api_containers(request):
    try:
        containers = get_containers()
        return JsonResponse({'ok': True, 'data': containers})
    except Exception as e:
        return JsonResponse({'ok': False, 'error': str(e)})