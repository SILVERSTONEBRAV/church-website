from rest_framework import generics, permissions, status
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from django.contrib.auth.models import User

from .models import (Offering, Rota, BibleVerse, GalleryItem, PrayerRequest, LiturgicalEvent, News,
                     VolunteerSlot, Stream, DirectoryEntry, Ministry, LectionaryReading, SermonNote, Feedback,
                     SystemSettings, VirtualAttendance, DonationCategory, Donation, Notification, Member,
                     SundaySchool, Visitor, Dedication, Catechism, Pledge, Expense, Account, Bank, Asset, AssetCategory,
                     SMSMessage, Meeting, SubParish, Jumuiya, ServiceProgram, Project, Wedding, JobOpportunity,
                     Employee, PayrollEntry, SocialLink)
from .serializers import (OfferingSerializer, RotaSerializer, BibleVerseSerializer, GalleryItemSerializer,
                          PrayerRequestSerializer, LiturgicalEventSerializer, NewsSerializer, VolunteerSlotSerializer,
                          StreamSerializer, DirectoryEntrySerializer, MinistrySerializer, LectionaryReadingSerializer,
                          SermonNoteSerializer, FeedbackSerializer, SystemSettingsSerializer, VirtualAttendanceSerializer,
                          DonationCategorySerializer, DonationSerializer, NotificationSerializer, MemberSerializer,
                          SundaySchoolSerializer, VisitorSerializer, DedicationSerializer, CatechismSerializer,
                          PledgeSerializer, ExpenseSerializer, AccountSerializer, BankSerializer, AssetSerializer,
                          AssetCategorySerializer, SMSMessageSerializer, MeetingSerializer, SubParishSerializer,
                          JumuiyaSerializer, ServiceProgramSerializer, ProjectSerializer, WeddingSerializer,
                          JobOpportunitySerializer, EmployeeSerializer, PayrollEntrySerializer, SocialLinkSerializer)

class OfferingList(generics.ListCreateAPIView):
    queryset = Offering.objects.all()
    serializer_class = OfferingSerializer
    permission_classes = [permissions.IsAuthenticated]

class OfferingDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Offering.objects.all()
    serializer_class = OfferingSerializer
    permission_classes = [permissions.IsAuthenticated]

class RotaList(generics.ListCreateAPIView):
    queryset = Rota.objects.all()
    serializer_class = RotaSerializer
    permission_classes = [permissions.IsAuthenticated]

class RotaDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Rota.objects.all()
    serializer_class = RotaSerializer
    permission_classes = [permissions.IsAuthenticated]

class BibleVerseList(generics.ListCreateAPIView):
    queryset = BibleVerse.objects.all()
    serializer_class = BibleVerseSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class BibleVerseDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = BibleVerse.objects.all()
    serializer_class = BibleVerseSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class GalleryItemList(generics.ListCreateAPIView):
    queryset = GalleryItem.objects.all()
    serializer_class = GalleryItemSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

class GalleryItemDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = GalleryItem.objects.all()
    serializer_class = GalleryItemSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

class PrayerRequestList(generics.ListCreateAPIView):
    queryset = PrayerRequest.objects.all()
    serializer_class = PrayerRequestSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class PrayerRequestDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = PrayerRequest.objects.all()
    serializer_class = PrayerRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

class LiturgicalEventList(generics.ListCreateAPIView):
    queryset = LiturgicalEvent.objects.all()
    serializer_class = LiturgicalEventSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class LiturgicalEventDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = LiturgicalEvent.objects.all()
    serializer_class = LiturgicalEventSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class NewsList(generics.ListCreateAPIView):
    queryset = News.objects.all()
    serializer_class = NewsSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

class NewsDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = News.objects.all()
    serializer_class = NewsSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

class VolunteerSlotList(generics.ListCreateAPIView):
    queryset = VolunteerSlot.objects.all()
    serializer_class = VolunteerSlotSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class VolunteerSlotDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = VolunteerSlot.objects.all()
    serializer_class = VolunteerSlotSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class StreamList(generics.ListCreateAPIView):
    queryset = Stream.objects.all()
    serializer_class = StreamSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class StreamDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Stream.objects.all()
    serializer_class = StreamSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class DirectoryEntryList(generics.ListCreateAPIView):
    queryset = DirectoryEntry.objects.all()
    serializer_class = DirectoryEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

class DirectoryEntryDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = DirectoryEntry.objects.all()
    serializer_class = DirectoryEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

class MinistryList(generics.ListCreateAPIView):
    queryset = Ministry.objects.all()
    serializer_class = MinistrySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class MinistryDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Ministry.objects.all()
    serializer_class = MinistrySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class LectionaryReadingList(generics.ListCreateAPIView):
    queryset = LectionaryReading.objects.all()
    serializer_class = LectionaryReadingSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class LectionaryReadingDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = LectionaryReading.objects.all()
    serializer_class = LectionaryReadingSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class SermonNoteList(generics.ListCreateAPIView):
    queryset = SermonNote.objects.all()
    serializer_class = SermonNoteSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class SermonNoteDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SermonNote.objects.all()
    serializer_class = SermonNoteSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class FeedbackList(generics.ListCreateAPIView):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.AllowAny]  # Public can submit

class FeedbackDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

# New model views
class SystemSettingsList(generics.ListCreateAPIView):
    queryset = SystemSettings.objects.all()
    serializer_class = SystemSettingsSerializer
    permission_classes = [permissions.IsAdminUser]

class SystemSettingsDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SystemSettings.objects.all()
    serializer_class = SystemSettingsSerializer
    permission_classes = [permissions.IsAdminUser]

class VirtualAttendanceList(generics.ListCreateAPIView):
    queryset = VirtualAttendance.objects.all()
    serializer_class = VirtualAttendanceSerializer
    permission_classes = [permissions.AllowAny]  # Allow anonymous tracking

class VirtualAttendanceDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = VirtualAttendance.objects.all()
    serializer_class = VirtualAttendanceSerializer
    permission_classes = [permissions.IsAuthenticated]

class DonationCategoryList(generics.ListCreateAPIView):
    queryset = DonationCategory.objects.filter(is_active=True)
    serializer_class = DonationCategorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class DonationCategoryDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = DonationCategory.objects.all()
    serializer_class = DonationCategorySerializer
    permission_classes = [permissions.IsAuthenticated]

class DonationList(generics.ListCreateAPIView):
    queryset = Donation.objects.all()
    serializer_class = DonationSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    parser_classes = [MultiPartParser, FormParser]

class DonationDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Donation.objects.all()
    serializer_class = DonationSerializer
    permission_classes = [permissions.IsAuthenticated]

class NotificationList(generics.ListCreateAPIView):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        # Users only see their own notifications
        if self.request.user.is_staff:
            return Notification.objects.all()
        return Notification.objects.filter(user=self.request.user)

class NotificationDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

class MemberList(generics.ListCreateAPIView):
    queryset = Member.objects.filter(is_active=True)
    serializer_class = MemberSerializer
    permission_classes = [permissions.IsAuthenticated]

class MemberDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Member.objects.all()
    serializer_class = MemberSerializer
    permission_classes = [permissions.IsAuthenticated]


# Member Registration and Login
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken

class MemberRegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        first_name = request.data.get('first_name', '')
        last_name = request.data.get('last_name', '')
        email = request.data.get('email')
        phone = request.data.get('phone', '')
        password = request.data.get('password')

        if not email or not password:
            return Response({'detail': 'Email and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(email=email).exists():
            return Response({'detail': 'A user with this email already exists.'}, status=status.HTTP_400_BAD_REQUEST)

        # Create user
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )

        # Create member profile
        Member.objects.create(
            user=user,
            phone=phone,
            is_active=True
        )

        return Response({'detail': 'Registration successful. Please login.'}, status=status.HTTP_201_CREATED)


class MemberLoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        if not email or not password:
            return Response({'detail': 'Email and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'detail': 'Invalid credentials.'}, status=status.HTTP_401_UNAUTHORIZED)

        if not user.check_password(password):
            return Response({'detail': 'Invalid credentials.'}, status=status.HTTP_401_UNAUTHORIZED)

        # Generate token
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'name': f"{user.first_name} {user.last_name}".strip() or user.email,
            'email': user.email
        })


# --- NEW VIEWS ---

# 1. Member Management
class SundaySchoolList(generics.ListCreateAPIView):
    queryset = SundaySchool.objects.all()
    serializer_class = SundaySchoolSerializer
    permission_classes = [permissions.IsAuthenticated]

class SundaySchoolDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SundaySchool.objects.all()
    serializer_class = SundaySchoolSerializer
    permission_classes = [permissions.IsAuthenticated]

class VisitorList(generics.ListCreateAPIView):
    queryset = Visitor.objects.all()
    serializer_class = VisitorSerializer
    permission_classes = [permissions.IsAuthenticated]

class VisitorDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Visitor.objects.all()
    serializer_class = VisitorSerializer
    permission_classes = [permissions.IsAuthenticated]

class DedicationList(generics.ListCreateAPIView):
    queryset = Dedication.objects.all()
    serializer_class = DedicationSerializer
    permission_classes = [permissions.IsAuthenticated]

class DedicationDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Dedication.objects.all()
    serializer_class = DedicationSerializer
    permission_classes = [permissions.IsAuthenticated]

class CatechismList(generics.ListCreateAPIView):
    queryset = Catechism.objects.all()
    serializer_class = CatechismSerializer
    permission_classes = [permissions.IsAuthenticated]

class CatechismDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Catechism.objects.all()
    serializer_class = CatechismSerializer
    permission_classes = [permissions.IsAuthenticated]

# 2. Finance
class PledgeList(generics.ListCreateAPIView):
    queryset = Pledge.objects.all()
    serializer_class = PledgeSerializer
    permission_classes = [permissions.IsAuthenticated]

class PledgeDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Pledge.objects.all()
    serializer_class = PledgeSerializer
    permission_classes = [permissions.IsAuthenticated]

class ExpenseList(generics.ListCreateAPIView):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer
    permission_classes = [permissions.IsAuthenticated]

class ExpenseDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer
    permission_classes = [permissions.IsAuthenticated]

class AccountList(generics.ListCreateAPIView):
    queryset = Account.objects.all()
    serializer_class = AccountSerializer
    permission_classes = [permissions.IsAuthenticated]

class AccountDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Account.objects.all()
    serializer_class = AccountSerializer
    permission_classes = [permissions.IsAuthenticated]

class BankList(generics.ListCreateAPIView):
    queryset = Bank.objects.all()
    serializer_class = BankSerializer
    permission_classes = [permissions.IsAuthenticated]

class BankDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Bank.objects.all()
    serializer_class = BankSerializer
    permission_classes = [permissions.IsAuthenticated]

class AssetCategoryList(generics.ListCreateAPIView):
    queryset = AssetCategory.objects.all()
    serializer_class = AssetCategorySerializer
    permission_classes = [permissions.IsAuthenticated]

class AssetCategoryDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = AssetCategory.objects.all()
    serializer_class = AssetCategorySerializer
    permission_classes = [permissions.IsAuthenticated]

class AssetList(generics.ListCreateAPIView):
    queryset = Asset.objects.all()
    serializer_class = AssetSerializer
    permission_classes = [permissions.IsAuthenticated]

class AssetDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Asset.objects.all()
    serializer_class = AssetSerializer
    permission_classes = [permissions.IsAuthenticated]

# 3. Communications
class SMSMessageList(generics.ListCreateAPIView):
    queryset = SMSMessage.objects.all()
    serializer_class = SMSMessageSerializer
    permission_classes = [permissions.IsAuthenticated]

class SMSMessageDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SMSMessage.objects.all()
    serializer_class = SMSMessageSerializer
    permission_classes = [permissions.IsAuthenticated]

class MeetingList(generics.ListCreateAPIView):
    queryset = Meeting.objects.all()
    serializer_class = MeetingSerializer
    permission_classes = [permissions.IsAuthenticated]

class MeetingDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Meeting.objects.all()
    serializer_class = MeetingSerializer
    permission_classes = [permissions.IsAuthenticated]

# 4. Services
class SubParishList(generics.ListCreateAPIView):
    queryset = SubParish.objects.all()
    serializer_class = SubParishSerializer
    permission_classes = [permissions.IsAuthenticated]

class SubParishDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SubParish.objects.all()
    serializer_class = SubParishSerializer
    permission_classes = [permissions.IsAuthenticated]

class JumuiyaList(generics.ListCreateAPIView):
    queryset = Jumuiya.objects.all()
    serializer_class = JumuiyaSerializer
    permission_classes = [permissions.IsAuthenticated]

class JumuiyaDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Jumuiya.objects.all()
    serializer_class = JumuiyaSerializer
    permission_classes = [permissions.IsAuthenticated]

class ServiceProgramList(generics.ListCreateAPIView):
    queryset = ServiceProgram.objects.all()
    serializer_class = ServiceProgramSerializer
    permission_classes = [permissions.IsAuthenticated]

class ServiceProgramDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = ServiceProgram.objects.all()
    serializer_class = ServiceProgramSerializer
    permission_classes = [permissions.IsAuthenticated]

class ProjectList(generics.ListCreateAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

class ProjectDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

# 5. Resources
class WeddingList(generics.ListCreateAPIView):
    queryset = Wedding.objects.all()
    serializer_class = WeddingSerializer
    permission_classes = [permissions.IsAuthenticated]

class WeddingDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Wedding.objects.all()
    serializer_class = WeddingSerializer
    permission_classes = [permissions.IsAuthenticated]

class JobOpportunityList(generics.ListCreateAPIView):
    queryset = JobOpportunity.objects.all()
    serializer_class = JobOpportunitySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class JobOpportunityDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = JobOpportunity.objects.all()
    serializer_class = JobOpportunitySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

# 6. HR
class EmployeeList(generics.ListCreateAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
    permission_classes = [permissions.IsAuthenticated]

class EmployeeDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
    permission_classes = [permissions.IsAuthenticated]

class PayrollEntryList(generics.ListCreateAPIView):
    queryset = PayrollEntry.objects.all()
    serializer_class = PayrollEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

class PayrollEntryDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = PayrollEntry.objects.all()
    serializer_class = PayrollEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

# 7. Social Media
class SocialLinkList(generics.ListCreateAPIView):
    queryset = SocialLink.objects.all()
    serializer_class = SocialLinkSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class SocialLinkDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SocialLink.objects.all()
    serializer_class = SocialLinkSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

# 8. User Management
class UserManagementView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        users = User.objects.all()
        data = []
        for user in users:
            data.append({
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'is_staff': user.is_staff,
                'is_active': user.is_active
            })
        return Response(data)

    def post(self, request):
        """Create a new user"""
        email = request.data.get('email')
        password = request.data.get('password')
        first_name = request.data.get('first_name', '')
        last_name = request.data.get('last_name', '')
        is_staff = request.data.get('is_staff', False)
        is_active = request.data.get('is_active', True)
        
        if not email:
            return Response({'detail': 'Email is required.'}, status=status.HTTP_400_BAD_REQUEST)
        
        if User.objects.filter(email=email).exists():
            return Response({'detail': 'A user with this email already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password or 'changeme123',
            first_name=first_name,
            last_name=last_name
        )
        user.is_staff = is_staff
        user.is_active = is_active
        user.save()
        
        return Response({
            'id': user.id,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_staff': user.is_staff,
            'is_active': user.is_active
        }, status=status.HTTP_201_CREATED)

    def put(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        # Update basic info
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.email = request.data.get('email', user.email)
        user.is_staff = request.data.get('is_staff', user.is_staff)
        user.is_active = request.data.get('is_active', user.is_active)
        
        # Password reset
        password = request.data.get('password')
        if password:
            user.set_password(password)
            
        user.save()
        return Response({'detail': 'User updated successfully.'})

    def delete(self, request, pk):
        try:
            user = User.objects.get(pk=pk)
        except User.DoesNotExist:
            return Response({'detail': 'User not found.'}, status=status.HTTP_404_NOT_FOUND)
        
        if user.is_superuser:
            return Response({'detail': 'Cannot delete superuser.'}, status=status.HTTP_400_BAD_REQUEST)
        
        user.delete()
        return Response({'detail': 'User deleted successfully.'}, status=status.HTTP_204_NO_CONTENT)


# 9. Admin Profile Management
class AdminProfileView(APIView):
    """View for admin to manage their own profile"""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_staff': user.is_staff,
            'date_joined': user.date_joined,
            'last_login': user.last_login
        })

    def put(self, request):
        user = request.user
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.email = request.data.get('email', user.email)
        user.save()
        return Response({'detail': 'Profile updated successfully.'})


class ChangePasswordView(APIView):
    """View for changing password"""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        user = request.user
        old_password = request.data.get('old_password')
        new_password = request.data.get('new_password')
        confirm_password = request.data.get('confirm_password')
        
        if not old_password or not new_password or not confirm_password:
            return Response({'detail': 'All fields are required.'}, status=status.HTTP_400_BAD_REQUEST)
        
        if not user.check_password(old_password):
            return Response({'detail': 'Current password is incorrect.'}, status=status.HTTP_400_BAD_REQUEST)
        
        if new_password != confirm_password:
            return Response({'detail': 'New passwords do not match.'}, status=status.HTTP_400_BAD_REQUEST)
        
        if len(new_password) < 8:
            return Response({'detail': 'Password must be at least 8 characters.'}, status=status.HTTP_400_BAD_REQUEST)
        
        user.set_password(new_password)
        user.save()
        return Response({'detail': 'Password changed successfully.'})


# 10. Payment Settings Management
class PaymentSettingsView(APIView):
    """View for managing payment provider credentials"""
    permission_classes = [permissions.IsAdminUser]
    
    PAYMENT_PROVIDERS = {
        'mpesa': ['consumer_key', 'consumer_secret', 'shortcode', 'passkey', 'callback_url', 'environment'],
        'paypal': ['client_id', 'client_secret', 'mode'],
        'stripe': ['publishable_key', 'secret_key'],
        'bank': ['account_name', 'account_number', 'bank_name', 'branch', 'swift_code']
    }

    def get(self, request):
        """Get all payment settings (values masked for security)"""
        provider = request.query_params.get('provider')
        
        if provider:
            settings = SystemSettings.objects.filter(category='payment', key__startswith=f'{provider}_')
        else:
            settings = SystemSettings.objects.filter(category='payment')
        
        result = {}
        for setting in settings:
            # Mask sensitive values
            if setting.is_encrypted or 'secret' in setting.key or 'key' in setting.key:
                masked_value = '****' + setting.value[-4:] if len(setting.value) > 4 else '****'
                result[setting.key] = masked_value
            else:
                result[setting.key] = setting.value
        
        return Response(result)

    def post(self, request):
        """Save payment settings"""
        provider = request.data.get('provider')
        settings_data = request.data.get('settings', {})
        
        if not provider or provider not in self.PAYMENT_PROVIDERS:
            return Response(
                {'detail': f'Invalid provider. Must be one of: {list(self.PAYMENT_PROVIDERS.keys())}'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Save each setting
        for key, value in settings_data.items():
            setting_key = f'{provider}_{key}'
            is_sensitive = 'secret' in key or 'key' in key or 'password' in key
            
            SystemSettings.objects.update_or_create(
                key=setting_key,
                defaults={
                    'value': value,
                    'category': 'payment',
                    'is_encrypted': is_sensitive,
                    'is_demo_mode': request.data.get('is_demo_mode', True)
                }
            )
        
        return Response({'detail': f'{provider.upper()} settings saved successfully.'})

    def delete(self, request, provider):
        """Delete all settings for a provider"""
        if provider not in self.PAYMENT_PROVIDERS:
            return Response({'detail': 'Invalid provider.'}, status=status.HTTP_400_BAD_REQUEST)
        
        SystemSettings.objects.filter(category='payment', key__startswith=f'{provider}_').delete()
        return Response({'detail': f'{provider.upper()} settings deleted.'}, status=status.HTTP_204_NO_CONTENT)


# 11. Public Payment Configuration (for frontend donation page)
class PublicPaymentConfigView(APIView):
    """Public endpoint for payment configurations (non-sensitive data only)"""
    permission_classes = [permissions.AllowAny]
    
    def get(self, request):
        """Get public payment configurations for frontend use"""
        settings = SystemSettings.objects.filter(category='payment')
        config = {
            'mpesa': {},
            'paypal': {},
            'stripe': {},
            'bank': {},
            'available_methods': []
        }
        
        # Collect settings by provider
        for setting in settings:
            # Only expose non-sensitive settings
            if setting.is_encrypted or 'secret' in setting.key or 'passkey' in setting.key:
                continue
            
            # Parse provider and field from key (e.g., mpesa_shortcode)
            parts = setting.key.split('_', 1)
            if len(parts) == 2:
                provider, field = parts
                if provider in config and setting.value:
                    config[provider][field] = setting.value
        
        # Determine which methods are available (have required fields)
        if config['mpesa'].get('shortcode') and config['mpesa'].get('environment'):
            config['available_methods'].append('mpesa')
        if config['paypal'].get('client') and config['paypal'].get('mode'):
            config['available_methods'].append('paypal')
        if config['stripe'].get('publishable'):
            config['available_methods'].append('stripe')
        if config['bank'].get('account_number') and config['bank'].get('bank_name'):
            config['available_methods'].append('bank')
        
        return Response(config)

class EmailSettingsView(APIView):
    """API endpoint for managing email SMTP settings"""
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        """Get current email settings"""
        from .models import EmailSettings
        settings = EmailSettings.get_settings()
        
        data = {
            'smtp_host': settings.smtp_host,
            'smtp_port': settings.smtp_port,
            'smtp_username': settings.smtp_username,
            'smtp_use_tls': settings.smtp_use_tls,
            'from_email': settings.from_email,
            'from_name': settings.from_name,
            # Don't send password in GET
        }
        return Response(data)
    
    def post(self, request):
        """Update email settings"""
        from .models import EmailSettings
        settings = EmailSettings.get_settings()
        
        # Update fields
        settings.smtp_host = request.data.get('smtp_host', settings.smtp_host)
        settings.smtp_port = request.data.get('smtp_port', settings.smtp_port)
        settings.smtp_username = request.data.get('smtp_username', settings.smtp_username)
        settings.smtp_use_tls = request.data.get('smtp_use_tls', settings.smtp_use_tls)
        settings.from_email = request.data.get('from_email', settings.from_email)
        settings.from_name = request.data.get('from_name', settings.from_name)
        
        # Only update password if provided
        if request.data.get('smtp_password'):
            settings.smtp_password = request.data.get('smtp_password')
        
        settings.save()
        
        return Response({'message': 'Email settings updated successfully'})

