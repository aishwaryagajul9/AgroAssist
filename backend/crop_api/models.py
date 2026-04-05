from django.db import models

class Crop(models.Model):
    crop_name = models.CharField(max_length=100)
    season = models.CharField(max_length=100)
    soil_required = models.CharField(max_length=100)

    def __str__(self):
        return self.crop_name