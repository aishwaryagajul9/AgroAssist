from django.db import models


# Farmer Model
class Farmer(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    city = models.CharField(max_length=100)
    password = models.CharField(max_length=100)

    def __str__(self):
        return self.name


# Crop Model
class Crop(models.Model):
    crop_name = models.CharField(max_length=100)
    season = models.CharField(max_length=100)
    soil_required = models.CharField(max_length=100)
    water_requirement = models.CharField(max_length=100)

    def __str__(self):
        return self.crop_name


# Weather Model
class Weather(models.Model):
    city = models.CharField(max_length=100)
    temperature = models.FloatField()
    humidity = models.FloatField()
    rainfall = models.FloatField()

    def __str__(self):
        return self.city


# Soil Model
class Soil(models.Model):
    soil_type = models.CharField(max_length=100)
    ph_level = models.FloatField()
    nutrients = models.CharField(max_length=200)

    def __str__(self):
        return self.soil_type