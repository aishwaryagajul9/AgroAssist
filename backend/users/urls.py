from django.urls import path
from .views import login_user, register_user, weather_view
from .views import market

urlpatterns = [
    path('login/', login_user),
    path('register/', register_user),
    path('weather/', weather_view),
    path('market/', market),
]