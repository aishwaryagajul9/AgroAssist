from django.urls import path
from .views import MarketListView

urlpatterns = [
    path('', MarketListView.as_view()),
]