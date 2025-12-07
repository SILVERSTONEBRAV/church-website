from django.contrib import admin
from django.urls import path
from events.views import EventList, EventDetail
from sermons.views import SermonList, SermonDetail
from core.views import (
    OfferingList, OfferingDetail, RotaList, RotaDetail, BibleVerseList, BibleVerseDetail,
    GalleryItemList, GalleryItemDetail, PrayerRequestList, PrayerRequestDetail,
    LiturgicalEventList, LiturgicalEventDetail, NewsList, NewsDetail,
    VolunteerSlotList, VolunteerSlotDetail, StreamList, StreamDetail,
    DirectoryEntryList, DirectoryEntryDetail, MinistryList, MinistryDetail,
    LectionaryReadingList, LectionaryReadingDetail, SermonNoteList, SermonNoteDetail,
    FeedbackList, FeedbackDetail, SystemSettingsList, SystemSettingsDetail,
    VirtualAttendanceList, VirtualAttendanceDetail, DonationCategoryList, DonationCategoryDetail,
    DonationList, DonationDetail, NotificationList, NotificationDetail, MemberList, MemberDetail,
    MemberRegisterView, MemberLoginView,
    SundaySchoolList, SundaySchoolDetail, VisitorList, VisitorDetail, DedicationList, DedicationDetail,
    CatechismList, CatechismDetail, PledgeList, PledgeDetail, ExpenseList, ExpenseDetail,
    AccountList, AccountDetail, BankList, BankDetail, AssetList, AssetDetail, AssetCategoryList, AssetCategoryDetail,
    SMSMessageList, SMSMessageDetail, MeetingList, MeetingDetail, SubParishList, SubParishDetail,
    JumuiyaList, JumuiyaDetail, ServiceProgramList, ServiceProgramDetail, ProjectList, ProjectDetail,
    WeddingList, WeddingDetail, JobOpportunityList, JobOpportunityDetail, EmployeeList, EmployeeDetail,
    PayrollEntryList, PayrollEntryDetail, SocialLinkList, SocialLinkDetail, UserManagementView,
    AdminProfileView, ChangePasswordView, PaymentSettingsView, PublicPaymentConfigView, EmailSettingsView
)
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.urls import include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/events/', EventList.as_view(), name='event-list'),
    path('api/events/<int:pk>/', EventDetail.as_view(), name='event-detail'),
    path('api/sermons/', SermonList.as_view(), name='sermon-list'),
    path('api/sermons/<int:pk>/', SermonDetail.as_view(), name='sermon-detail'),
    path('api/offerings/', OfferingList.as_view(), name='offering-list'),
    path('api/offerings/<int:pk>/', OfferingDetail.as_view(), name='offering-detail'),
    path('api/rotas/', RotaList.as_view(), name='rota-list'),
    path('api/rotas/<int:pk>/', RotaDetail.as_view(), name='rota-detail'),
    path('api/verses/', BibleVerseList.as_view(), name='verse-list'),
    path('api/verses/<int:pk>/', BibleVerseDetail.as_view(), name='verse-detail'),
    path('api/gallery/', GalleryItemList.as_view(), name='gallery-list'),
    path('api/gallery/<int:pk>/', GalleryItemDetail.as_view(), name='gallery-detail'),
    path('api/prayers/', PrayerRequestList.as_view(), name='prayer-list'),
    path('api/prayers/<int:pk>/', PrayerRequestDetail.as_view(), name='prayer-detail'),
    path('api/liturgical/', LiturgicalEventList.as_view(), name='liturgical-list'),
    path('api/liturgical/<int:pk>/', LiturgicalEventDetail.as_view(), name='liturgical-detail'),
    path('api/news/', NewsList.as_view(), name='news-list'),
    path('api/news/<int:pk>/', NewsDetail.as_view(), name='news-detail'),
    path('api/volunteers/', VolunteerSlotList.as_view(), name='volunteer-list'),
    path('api/volunteers/<int:pk>/', VolunteerSlotDetail.as_view(), name='volunteer-detail'),
    path('api/streams/', StreamList.as_view(), name='stream-list'),
    path('api/streams/<int:pk>/', StreamDetail.as_view(), name='stream-detail'),
    path('api/directory/', DirectoryEntryList.as_view(), name='directory-list'),
    path('api/directory/<int:pk>/', DirectoryEntryDetail.as_view(), name='directory-detail'),
    path('api/ministries/', MinistryList.as_view(), name='ministry-list'),
    path('api/ministries/<int:pk>/', MinistryDetail.as_view(), name='ministry-detail'),
    path('api/lectionary/', LectionaryReadingList.as_view(), name='lectionary-list'),
    path('api/lectionary/<int:pk>/', LectionaryReadingDetail.as_view(), name='lectionary-detail'),
    path('api/sermon-notes/', SermonNoteList.as_view(), name='sermon-note-list'),
    path('api/sermon-notes/<int:pk>/', SermonNoteDetail.as_view(), name='sermon-note-detail'),
    path('api/feedback/', FeedbackList.as_view(), name='feedback-list'),
    path('api/feedback/<int:pk>/', FeedbackDetail.as_view(), name='feedback-detail'),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # New endpoints
    path('api/settings/', SystemSettingsList.as_view(), name='settings-list'),
    path('api/settings/<int:pk>/', SystemSettingsDetail.as_view(), name='settings-detail'),
    path('api/virtual-attendance/', VirtualAttendanceList.as_view(), name='virtual-attendance-list'),
    path('api/virtual-attendance/<int:pk>/', VirtualAttendanceDetail.as_view(), name='virtual-attendance-detail'),
    path('api/donation-categories/', DonationCategoryList.as_view(), name='donation-category-list'),
    path('api/donation-categories/<int:pk>/', DonationCategoryDetail.as_view(), name='donation-category-detail'),
    path('api/donations/', DonationList.as_view(), name='donation-list'),
    path('api/donations/<int:pk>/', DonationDetail.as_view(), name='donation-detail'),
    path('api/notifications/', NotificationList.as_view(), name='notification-list'),
    path('api/notifications/<int:pk>/', NotificationDetail.as_view(), name='notification-detail'),
    path('api/members/', MemberList.as_view(), name='member-list'),
    path('api/members/<int:pk>/', MemberDetail.as_view(), name='member-detail'),
    # Member Portal Authentication
    path('api/member-register/', MemberRegisterView.as_view(), name='member-register'),
    path('api/member-login/', MemberLoginView.as_view(), name='member-login'),
    
    # --- NEW ENDPOINTS ---
    # Member Management
    path('api/sunday-school/', SundaySchoolList.as_view(), name='sunday-school-list'),
    path('api/sunday-school/<int:pk>/', SundaySchoolDetail.as_view(), name='sunday-school-detail'),
    path('api/visitors/', VisitorList.as_view(), name='visitor-list'),
    path('api/visitors/<int:pk>/', VisitorDetail.as_view(), name='visitor-detail'),
    path('api/dedications/', DedicationList.as_view(), name='dedication-list'),
    path('api/dedications/<int:pk>/', DedicationDetail.as_view(), name='dedication-detail'),
    path('api/catechism/', CatechismList.as_view(), name='catechism-list'),
    path('api/catechism/<int:pk>/', CatechismDetail.as_view(), name='catechism-detail'),
    
    # Finance
    path('api/pledges/', PledgeList.as_view(), name='pledge-list'),
    path('api/pledges/<int:pk>/', PledgeDetail.as_view(), name='pledge-detail'),
    path('api/expenses/', ExpenseList.as_view(), name='expense-list'),
    path('api/expenses/<int:pk>/', ExpenseDetail.as_view(), name='expense-detail'),
    path('api/accounts/', AccountList.as_view(), name='account-list'),
    path('api/accounts/<int:pk>/', AccountDetail.as_view(), name='account-detail'),
    path('api/banks/', BankList.as_view(), name='bank-list'),
    path('api/banks/<int:pk>/', BankDetail.as_view(), name='bank-detail'),
    path('api/assets/', AssetList.as_view(), name='asset-list'),
    path('api/assets/<int:pk>/', AssetDetail.as_view(), name='asset-detail'),
    path('api/asset-categories/', AssetCategoryList.as_view(), name='asset-category-list'),
    path('api/asset-categories/<int:pk>/', AssetCategoryDetail.as_view(), name='asset-category-detail'),
    
    # Communications
    path('api/sms-messages/', SMSMessageList.as_view(), name='sms-message-list'),
    path('api/sms-messages/<int:pk>/', SMSMessageDetail.as_view(), name='sms-message-detail'),
    path('api/meetings/', MeetingList.as_view(), name='meeting-list'),
    path('api/meetings/<int:pk>/', MeetingDetail.as_view(), name='meeting-detail'),
    
    # Services
    path('api/sub-parishes/', SubParishList.as_view(), name='sub-parish-list'),
    path('api/sub-parishes/<int:pk>/', SubParishDetail.as_view(), name='sub-parish-detail'),
    path('api/jumuiyas/', JumuiyaList.as_view(), name='jumuiya-list'),
    path('api/jumuiyas/<int:pk>/', JumuiyaDetail.as_view(), name='jumuiya-detail'),
    path('api/service-programs/', ServiceProgramList.as_view(), name='service-program-list'),
    path('api/service-programs/<int:pk>/', ServiceProgramDetail.as_view(), name='service-program-detail'),
    path('api/projects/', ProjectList.as_view(), name='project-list'),
    path('api/projects/<int:pk>/', ProjectDetail.as_view(), name='project-detail'),
    
    # Resources
    path('api/weddings/', WeddingList.as_view(), name='wedding-list'),
    path('api/weddings/<int:pk>/', WeddingDetail.as_view(), name='wedding-detail'),
    path('api/job-opportunities/', JobOpportunityList.as_view(), name='job-opportunity-list'),
    path('api/job-opportunities/<int:pk>/', JobOpportunityDetail.as_view(), name='job-opportunity-detail'),
    
    # HR
    path('api/employees/', EmployeeList.as_view(), name='employee-list'),
    path('api/employees/<int:pk>/', EmployeeDetail.as_view(), name='employee-detail'),
    path('api/payroll/', PayrollEntryList.as_view(), name='payroll-list'),
    path('api/payroll/<int:pk>/', PayrollEntryDetail.as_view(), name='payroll-detail'),
    
    # Social Media
    path('api/social-links/', SocialLinkList.as_view(), name='social-link-list'),
    path('api/social-links/<int:pk>/', SocialLinkDetail.as_view(), name='social-link-detail'),
    
    # User Management
    path('api/users/', UserManagementView.as_view(), name='user-list'),
    path('api/users/<int:pk>/', UserManagementView.as_view(), name='user-detail'),
    
    # Admin Profile & Settings
    path('api/admin-profile/', AdminProfileView.as_view(), name='admin-profile'),
    path('api/change-password/', ChangePasswordView.as_view(), name='change-password'),
    path('api/payment-settings/', PaymentSettingsView.as_view(), name='payment-settings'),
    path('api/payment-settings/<str:provider>/', PaymentSettingsView.as_view(), name='payment-settings-detail'),
    # Public payment configuration    # Payment Config
    path('api/payment-config/', PublicPaymentConfigView.as_view(), name='public-payment-config'),
    
    # Prayer Wall
    path('api/prayer-wall/', include('prayer.urls')),
    
    # Email Settings
    path('api/email-settings/', EmailSettingsView.as_view(), name='email-settings'),
]

from django.views.generic import TemplateView
from django.urls import re_path


