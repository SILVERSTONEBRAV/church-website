from rest_framework import serializers
from .models import Event

class EventSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=False, allow_null=True)
    video = serializers.FileField(required=False, allow_null=True)
    
    class Meta:
        model = Event
        fields = ['id', 'title', 'date', 'description', 'image', 'image_url', 'video', 'video_url', 'created_at']
        read_only_fields = ['created_at']
