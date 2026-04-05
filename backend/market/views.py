from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Market

class MarketListView(APIView):
    def get(self, request):
        queryset = Market.objects.all()
        data = list(queryset.values())
        return Response(data)