from rest_framework import serializers
from .models import Sermon

class SermonSerializer(serializers.ModelSerializer):
    audio_url = serializers.FileField(required=False, allow_null=True)
    video_url = serializers.FileField(required=False, allow_null=True)

    class Meta:
        model = Sermon
        fields = ['id', 'title', 'date', 'audio_url', 'video_url', 'text', 'created_at']
