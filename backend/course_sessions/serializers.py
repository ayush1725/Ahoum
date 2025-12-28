from rest_framework import serializers
from .models import Session

class SessionSerializer(serializers.ModelSerializer):
    # We use a MethodField to manually build the creator info 
    # This avoids importing UserSerializer and prevents the crash you saw earlier
    creator_details = serializers.SerializerMethodField()

    class Meta:
        model = Session
        fields = [
            'id', 'title', 'description', 'start_time', 
            'duration_minutes', 'price', 'creator', 'creator_details',
            'created_at'
        ]
        # 'creator' is set automatically by the logged-in user, so it's read-only
        read_only_fields = ['creator', 'created_at']

    def get_creator_details(self, obj):
        """
        Manually construct the creator's public profile.
        Checks if avatar exists before trying to access .url to avoid crashes.
        """
        creator = obj.creator
        avatar_url = None
        
        # Safely get avatar URL if it exists
        if hasattr(creator, 'avatar') and creator.avatar:
            try:
                avatar_url = creator.avatar.url
            except Exception:
                avatar_url = None

        return {
            "id": creator.id,
            "name": f"{creator.first_name} {creator.last_name}" or creator.username,
            "bio": getattr(creator, 'bio', ""),
            "avatar": avatar_url
        }

    def create(self, validated_data):
        # Automatically assign the logged-in user as the creator
        validated_data['creator'] = self.context['request'].user
        return super().create(validated_data)