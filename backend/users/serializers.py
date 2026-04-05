from rest_framework import serializers
from .models import Farmer

class FarmerSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = Farmer
        fields = ["id", "name", "email", "phone", "city", "password"]

    def create(self, validated_data):
        password = validated_data.pop("password")

        farmer = Farmer.objects.create(**validated_data)

        # ✅ simple password store
        farmer.password = password
        farmer.save()

        return farmer