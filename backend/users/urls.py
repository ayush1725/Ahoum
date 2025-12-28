from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import GoogleLoginView, UserProfileView

urlpatterns = [
    # Google OAuth Login
    path('google/', GoogleLoginView.as_view(), name='google_login'),
    
    # Standard JWT Login (for Postman/manual testing)
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    
    # JWT Token Refresh
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # User Profile (GET to view, PUT/PATCH to update)
    path('profile/', UserProfileView.as_view(), name='user_profile'),
]