from rest_framework import viewsets, permissions, filters
from .models import Session
from .serializers import SessionSerializer

class IsCreatorOrReadOnly(permissions.BasePermission):
    """
    - GET: Allowed for everyone (Public Catalog).
    - POST: Allowed for Authenticated Users.
    - PUT/DELETE: Allowed only for the Creator of the session.
    """
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_authenticated

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.creator == request.user

class SessionViewSet(viewsets.ModelViewSet):
    queryset = Session.objects.all().order_by('-start_time')
    serializer_class = SessionSerializer
    permission_classes = [IsCreatorOrReadOnly]
    
    # Enable Search (e.g., /api/sessions/?search=Meditation)
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'description']