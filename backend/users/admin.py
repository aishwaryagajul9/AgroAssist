from django.contrib import admin
from .models import Farmer, Crop, Weather, Soil


# Farmer Admin
@admin.register(Farmer)
class FarmerAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'phone', 'city')
    search_fields = ('name', 'email', 'phone', 'city')
    list_filter = ('city',)


# Crop Admin
@admin.register(Crop)
class CropAdmin(admin.ModelAdmin):
    list_display = ('crop_name', 'season', 'soil_required', 'water_requirement')
    search_fields = ('crop_name', 'season')


# Weather Admin
@admin.register(Weather)
class WeatherAdmin(admin.ModelAdmin):
    list_display = ('city', 'temperature', 'humidity', 'rainfall')
    search_fields = ('city',)


# Soil Admin
@admin.register(Soil)
class SoilAdmin(admin.ModelAdmin):
    list_display = ('soil_type', 'ph_level', 'nutrients')
    search_fields = ('soil_type',)