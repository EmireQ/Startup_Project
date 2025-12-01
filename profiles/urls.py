from django.urls import path
from .views import (
    StartupProfileListCreateView,
    StartupProfileDetailView,
    profiles_list,
)

urlpatterns = [
    path('profiles/', StartupProfileListCreateView.as_view(), name='profile-list-create'),
    path('profiles/<int:pk>/', StartupProfileDetailView.as_view(), name='profile-detail'),
    path('profiles-view/', profiles_list, name='profiles-view'),
]
