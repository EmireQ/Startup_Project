from django.shortcuts import render
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import StartupProfile
from .serializers import StartupProfileSerializer

# API Views
class StartupProfileListCreateView(generics.ListCreateAPIView):
    queryset = StartupProfile.objects.all()
    serializer_class = StartupProfileSerializer
    permission_classes = [IsAuthenticated]

class StartupProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = StartupProfile.objects.all()
    serializer_class = StartupProfileSerializer
    permission_classes = [IsAuthenticated]

# Template View (for HTML UI)
def profiles_list(request):
    profiles = StartupProfile.objects.all()
    return render(request, 'profiles_list.html', {'profiles': profiles})


def home(request):
    return render(request, 'home.html')

