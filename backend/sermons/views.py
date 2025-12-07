from rest_framework import generics
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Sermon
from .serializers import SermonSerializer

class SermonList(generics.ListCreateAPIView):
    queryset = Sermon.objects.all()
    serializer_class = SermonSerializer
    parser_classes = [MultiPartParser, FormParser]

class SermonDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Sermon.objects.all()
    serializer_class = SermonSerializer
    parser_classes = [MultiPartParser, FormParser]
