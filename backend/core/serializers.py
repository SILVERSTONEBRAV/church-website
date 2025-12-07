from rest_framework import serializers
from .models import (Offering, Rota, BibleVerse, GalleryItem, PrayerRequest, LiturgicalEvent, News,
                     VolunteerSlot, Stream, DirectoryEntry, Ministry, LectionaryReading, SermonNote, Feedback,
                     SystemSettings, VirtualAttendance, DonationCategory, Donation, Notification, Member,
                     SundaySchool, Visitor, Dedication, Catechism, Pledge, Expense, Account, Bank, Asset, AssetCategory,
                     SMSMessage, Meeting, SubParish, Jumuiya, ServiceProgram, Project, Wedding, JobOpportunity,
                     Employee, PayrollEntry, SocialLink)
from events.serializers import EventSerializer
from sermons.serializers import SermonSerializer

class OfferingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Offering
        fields = '__all__'

class RotaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rota
        fields = '__all__'

class BibleVerseSerializer(serializers.ModelSerializer):
    class Meta:
        model = BibleVerse
        fields = '__all__'

class GalleryItemSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=True)
    
    class Meta:
        model = GalleryItem
        fields = '__all__'

class PrayerRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrayerRequest
        fields = '__all__'

class LiturgicalEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = LiturgicalEvent
        fields = '__all__'

class NewsSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=False, allow_null=True)
    video = serializers.FileField(required=False, allow_null=True)
    
    class Meta:
        model = News
        fields = ['id', 'title', 'content', 'image', 'image_url', 'video', 'video_url', 'date', 'created_at']
        read_only_fields = ['created_at']

class VolunteerSlotSerializer(serializers.ModelSerializer):
    event = EventSerializer(read_only=True)
    rota = RotaSerializer(read_only=True)
    class Meta:
        model = VolunteerSlot
        fields = '__all__'

class StreamSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stream
        fields = '__all__'

class DirectoryEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = DirectoryEntry
        fields = '__all__'

class MinistrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Ministry
        fields = '__all__'

class LectionaryReadingSerializer(serializers.ModelSerializer):
    class Meta:
        model = LectionaryReading
        fields = '__all__'

class SermonNoteSerializer(serializers.ModelSerializer):
    sermon = SermonSerializer(read_only=True)
    file = serializers.FileField(required=False, allow_null=True)
    
    class Meta:
        model = SermonNote
        fields = '__all__'

class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = '__all__'

# New model serializers
class SystemSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SystemSettings
        fields = '__all__'
        extra_kwargs = {'value': {'write_only': True}}  # Don't expose sensitive data in GET

class VirtualAttendanceSerializer(serializers.ModelSerializer):
    stream_title = serializers.CharField(source='stream.title', read_only=True)
    user_name = serializers.CharField(source='user.username', read_only=True, allow_null=True)
    
    class Meta:
        model = VirtualAttendance
        fields = '__all__'

class DonationCategorySerializer(serializers.ModelSerializer):
    progress_percentage = serializers.SerializerMethodField()
    
    def get_progress_percentage(self, obj):
        if obj.target_amount and obj.target_amount > 0:
            return round((float(obj.current_amount) / float(obj.target_amount)) * 100, 2)
        return 0
    
    class Meta:
        model = DonationCategory
        fields = '__all__'

class DonationSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True, allow_null=True)
    proof_of_payment = serializers.ImageField(required=False, allow_null=True)
    
    class Meta:
        model = Donation
        fields = '__all__'
        read_only_fields = ('transaction_id', 'status', 'date')

class NotificationSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True, allow_null=True)
    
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

# --- NEW SERIALIZERS ---

# 1. Member Management
class SundaySchoolSerializer(serializers.ModelSerializer):
    class Meta:
        model = SundaySchool
        fields = '__all__'

class VisitorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Visitor
        fields = '__all__'

class DedicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dedication
        fields = '__all__'

class CatechismSerializer(serializers.ModelSerializer):
    class Meta:
        model = Catechism
        fields = '__all__'

# 2. Finance
class PledgeSerializer(serializers.ModelSerializer):
    member_name = serializers.CharField(source='member.user.get_full_name', read_only=True)
    
    class Meta:
        model = Pledge
        fields = '__all__'

class ExpenseSerializer(serializers.ModelSerializer):
    approved_by_name = serializers.CharField(source='approved_by.get_full_name', read_only=True)
    receipt = serializers.FileField(required=False, allow_null=True)
    
    class Meta:
        model = Expense
        fields = '__all__'

class AccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = Account
        fields = '__all__'

class BankSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bank
        fields = '__all__'

class AssetCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = AssetCategory
        fields = '__all__'

class AssetSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = Asset
        fields = '__all__'

# 3. Communications
class SMSMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = SMSMessage
        fields = '__all__'

class MeetingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Meeting
        fields = '__all__'

# 4. Services
class SubParishSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubParish
        fields = '__all__'

class JumuiyaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jumuiya
        fields = '__all__'

class ServiceProgramSerializer(serializers.ModelSerializer):
    file = serializers.FileField(required=False, allow_null=True)
    
    class Meta:
        model = ServiceProgram
        fields = '__all__'

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = '__all__'

# 5. Resources
class WeddingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wedding
        fields = '__all__'

class JobOpportunitySerializer(serializers.ModelSerializer):
    class Meta:
        model = JobOpportunity
        fields = '__all__'

# 6. HR
class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = '__all__'

class PayrollEntrySerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(source='employee.full_name', read_only=True)
    
    class Meta:
        model = PayrollEntry
        fields = '__all__'

# 7. Social Media
class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = '__all__'

# 8. Admin Profile & Authentication
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password

class AdminProfileSerializer(serializers.ModelSerializer):
    """Serializer for admin to update their own profile"""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']
        read_only_fields = ['id', 'username']

class ChangePasswordSerializer(serializers.Serializer):
    """Serializer for password change"""
    old_password = serializers.CharField(required=True, write_only=True)
    new_password = serializers.CharField(required=True, write_only=True)
    confirm_password = serializers.CharField(required=True, write_only=True)
    
    def validate_new_password(self, value):
        validate_password(value)
        return value
    
    def validate(self, data):
        if data['new_password'] != data['confirm_password']:
            raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})
        return data

class PaymentSettingsSerializer(serializers.Serializer):
    """Serializer for managing payment provider credentials"""
    provider = serializers.ChoiceField(choices=[
        ('mpesa', 'M-Pesa'),
        ('paypal', 'PayPal'),
        ('stripe', 'Stripe'),
        ('bank', 'Bank Transfer')
    ])
    settings = serializers.DictField(child=serializers.CharField(), required=True)
    
    # Expected settings per provider:
    # mpesa: consumer_key, consumer_secret, shortcode, passkey, callback_url
    # paypal: client_id, client_secret, mode (sandbox/live)
    # stripe: publishable_key, secret_key
    # bank: account_name, account_number, bank_name, branch, swift_code

class UserSerializer(serializers.ModelSerializer):
    """Serializer for user management"""
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'is_staff', 'is_active', 'date_joined', 'last_login']
        read_only_fields = ['id', 'date_joined', 'last_login']
    
    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = User.objects.create(**validated_data)
        if password:
            user.set_password(password)
            user.save()
        return user
    
    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if password:
            instance.set_password(password)
        instance.save()
        return instance

