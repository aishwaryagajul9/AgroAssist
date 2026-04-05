from django.db import models

class Market(models.Model):
    crop = models.CharField(max_length=100)
    price = models.IntegerField()

    def __str__(self):
        return self.crop