from rest_framework import permissions

class IsCreatorOrReadOnly(permissions.BasePermission):
    """
    Custom permission to only allow Creators to edit objects.
    Users can only view (GET) them.
    """
    def has_permission(self, request, view):
        # Allow read-only permissions for any request (GET, HEAD, OPTIONS)
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions are only allowed to the creator
        return request.user.is_authenticated and request.user.role == 'CREATOR'