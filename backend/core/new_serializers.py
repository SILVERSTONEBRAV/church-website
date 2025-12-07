from rest_framework import serializers
from .models import (SystemSettings, VirtualAttendance, DonationCategory, Donation, 
                     Notification, Member, GalleryItem, Stream)

class SystemSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SystemSettings
        fields = '__all__'
        extra_kwargs = {'value': {'write_only': True}}  # Don't expose sensitive data

class VirtualAttendanceSerializer(serializers.ModelSerializer):
    stream_title = serializers.CharField(source='stream.title', read_only=True)
    user_name = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = VirtualAttendance
        fields = '__all__'

class DonationCategorySerializer(serializers.ModelSerializer):
    progress_percentage = serializers.SerializerMethodField()
    
    def get_progress_percentage(self, obj):
        if obj.target_amount and obj.target_amount > 0:
            return (obj.current_amount / obj.target_amount) * 100
        return 0
    
    class Meta:
        model = DonationCategory
        fields = '__all__'

class DonationSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = Donation
        fields = '__all__'
        read_only_fields = ('transaction_id', 'status', 'date')

class NotificationSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Notification
        fields = '__all__'

class MemberSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    full_name = serializers.SerializerMethodField()
    
    def get_full_name(self, obj):
        return obj.user.get_full_name() or obj.user.username
    
    class Meta:
        model = Member
        fields = '__all__'
