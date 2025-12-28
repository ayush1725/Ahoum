from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics, permissions, status
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.conf import settings
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt

# Google Libraries
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

from .serializers import RegisterSerializer, UserSerializer, UserProfileUpdateSerializer

User = get_user_model()

@method_decorator(csrf_exempt, name='dispatch')
class GoogleLoginView(APIView):
    permission_classes = [permissions.AllowAny]
    # Ensure this throttle scope is defined in settings.py REST_FRAMEWORK section
    throttle_scope = 'sensitive_auth'

    def post(self, request):
        token = request.data.get('token')
        # Allow frontend to specify role, default to 'USER'
        role = request.data.get('role', 'USER').upper()
        
        if not token:
            return Response({'error': 'Google token is required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # 1. VERIFY TOKEN WITH GOOGLE
            try:
                id_info = id_token.verify_oauth2_token(
                    token, 
                    google_requests.Request(), 
                    settings.GOOGLE_CLIENT_ID
                )
            except ValueError as e:
                return Response({'error': f'Invalid Google Token: {str(e)}'}, status=status.HTTP_400_BAD_REQUEST)

            # 2. EXTRACT USER INFO
            email = id_info.get('email')
            first_name = id_info.get('given_name', '')
            last_name = id_info.get('family_name', '')
            # Google also provides a picture URL, which you could save as a default avatar
            google_avatar = id_info.get('picture', '')

            # 3. GET OR CREATE USER
            user, created = User.objects.get_or_create(
                email=email,
                defaults={
                    'username': email, 
                    'first_name': first_name,
                    'last_name': last_name,
                    'role': role if role in ['USER', 'CREATOR'] else 'USER'
                }
            )

            # 4. INITIALIZE NEW USER
            if created:
                user.set_unusable_password() # Google users don't need a local password
                user.save()

            # 5. GENERATE JWT TOKENS
            refresh = RefreshToken.for_user(user)
            
            # Manually add role to access token claims if your frontend needs it in getUserFromToken()
            refresh['role'] = user.role

            return Response({
                'status': 'success',
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data # Use serializer for consistent data format
            })

        except Exception as e:
            return Response({'error': f'Server Error: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class UserProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return UserProfileUpdateSerializer
        return UserSerializer