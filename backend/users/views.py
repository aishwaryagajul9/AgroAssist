from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import FarmerSerializer
from .models import Farmer, Weather
import requests


# ============================
# Register User
# ============================
@api_view(['POST'])
def register_user(request):
    serializer = FarmerSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()

        return Response({
            "message": "User registered successfully",
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email
            }
        }, status=status.HTTP_201_CREATED)

    return Response({
        "error": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


# ============================
# Login User
# ============================
@api_view(['POST'])
def login_user(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response({
            "error": "Email and Password required"
        }, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = Farmer.objects.get(email=email)

        if user.password == password:
            return Response({
                "message": "Login successful",
                "user": {
                    "id": user.id,
                    "name": user.name,
                    "email": user.email,
                    "phone": user.phone,
                    "city": user.city
                }
            }, status=status.HTTP_200_OK)

        else:
            return Response({
                "error": "Invalid credentials"
            }, status=status.HTTP_401_UNAUTHORIZED)

    except Farmer.DoesNotExist:
        return Response({
            "error": "User not found"
        }, status=status.HTTP_404_NOT_FOUND)


# ============================
# Weather API (AUTO SAVE + DUPLICATE CONTROL)
# ============================
@api_view(['GET'])
def weather_view(request):
    city = request.GET.get('city')

    if not city:
        return Response({"error": "City required"}, status=400)

    API_KEY = "447825553e2cd8c3cbca5c13c2222b0b"

    # 🔥 IMPORTANT: same endpoint use kiya jo frontend use kar raha hai
    url = f"https://api.openweathermap.org/data/2.5/forecast?q={city.strip()}&appid={API_KEY}&units=metric"

    response = requests.get(url)
    data = response.json()

    if response.status_code == 200 and data.get("list"):

        first = data["list"][0]

        temperature = first["main"]["temp"]
        humidity = first["main"]["humidity"]
        rainfall = first.get("rain", {}).get("3h", 0)

        # ✅ DUPLICATE CONTROL (same city update karega)
        Weather.objects.update_or_create(
            city=city.strip(),
            defaults={
                "temperature": temperature,
                "humidity": humidity,
                "rainfall": rainfall
            }
        )

        return Response({
            "city": city,
            "temperature": temperature,
            "humidity": humidity,
            "rainfall": rainfall,
            "description": first["weather"][0]["description"]
        })

    else:
        return Response({"error": "City not found"}, status=404)
    


    # ============================
# ============================
# Market Price (SEARCH BASED)
# ============================
@api_view(['GET'])
def market(request):
    crop = request.GET.get('crop')

    if not crop:
        return Response({"error": "Crop required"}, status=400)

    # dummy data (safe for viva)
    market_data = {
        "wheat": "₹2200/quintal",
        "rice": "₹3000/quintal",
        "maize": "₹1800/quintal",
        "sugarcane": "₹350/quintal"
    }

    price = market_data.get(crop.lower())

    if price:
        return Response({
            "crop": crop,
            "price": price
        })
    else:
        return Response({"error": "Crop not found"}, status=404)