from django.shortcuts import render
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import PrayerWall, PrayerSupport
from .serializers import PrayerWallSerializer

class PrayerWallViewSet(viewsets.ModelViewSet):
    queryset = PrayerWall.objects.all()
    serializer_class = PrayerWallSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = PrayerWall.objects.all()
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        return queryset
    
    def perform_create(self, serializer):
        if self.request.user.is_authenticated:
            serializer.save(author=self.request.user)
        else:
            serializer.save()
    
    @action(detail=True, methods=['post'])
    def add_support(self, request, pk=None):
        prayer = self.get_object()
        support_type = request.data.get('support_type', 'praying')
        
        if not request.user.is_authenticated:
            return Response({'error': 'Login required'}, status=status.HTTP_401_UNAUTHORIZED)
        
        existing = PrayerSupport.objects.filter(
            prayer=prayer, user=request.user, support_type=support_type
        ).first()
        
        if existing:
            return Response({'message': f'Already added {support_type}'}, status=status.HTTP_200_OK)
        
        PrayerSupport.objects.create(prayer=prayer, user=request.user, support_type=support_type)
        serializer = self.get_serializer(prayer)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'])
    def mark_answered(self, request, pk=None):
        prayer = self.get_object()
        
        if not request.user.is_authenticated or prayer.author != request.user:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
        
        prayer.status = 'answered'
        prayer.testimony = request.data.get('testimony', '')
        prayer.save()
        
        serializer = self.get_serializer(prayer)
        return Response(serializer.data)
