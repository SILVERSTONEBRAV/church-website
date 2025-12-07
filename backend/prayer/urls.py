from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import PrayerWallViewSet

router = DefaultRouter()
router.register(r'wall', PrayerWallViewSet, basename='prayer-wall')

urlpatterns = [
    path('', include(router.urls)),
]
