from rest_framework import serializers
from .models import PrayerWall, PrayerSupport

class PrayerSupportSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrayerSupport
        fields = ['id', 'prayer', 'user', 'support_type', 'created_at']
        read_only_fields = ['created_at']

class PrayerWallSerializer(serializers.ModelSerializer):
    supports_count = serializers.SerializerMethodField()
    praying_count = serializers.SerializerMethodField()
    amen_count = serializers.SerializerMethodField()
    display_name = serializers.ReadOnlyField()
    
    class Meta:
        model = PrayerWall
        fields = [
            'id', 'title', 'content', 'author', 'author_name', 
            'is_anonymous', 'status', 'testimony', 'display_name',
            'supports_count', 'praying_count', 'amen_count',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at', 'display_name']
    
    def get_supports_count(self, obj):
        return obj.supports.count()
    
    def get_praying_count(self, obj):
        return obj.supports.filter(support_type='praying').count()
    
    def get_amen_count(self, obj):
        return obj.supports.filter(support_type='amen').count()
