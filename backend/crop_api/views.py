from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Crop

@api_view(['GET'])
def crop_recommendation(request):
    season = request.GET.get('season')
    soil = request.GET.get('soil')

    crops = Crop.objects.all()

    if season:
        crops = crops.filter(season__iexact=season)

    if soil:
        crops = crops.filter(soil_required__icontains=soil)

    return Response(list(crops.values()))