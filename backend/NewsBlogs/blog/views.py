from django.shortcuts import render
from rest_framework import viewsets
from .models import News
from .serialzer import NewsSerializer

# Create your views here.
class NewsViewSet(viewsets.ModelViewSet):
    serializer_class = NewsSerializer
    queryset = News.objects.all()