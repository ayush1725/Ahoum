from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    """
    Used for displaying user data. 
    Includes avatar URL for the profile page.
    """
    class Meta:
        model = User
        fields = ('id', 'email', 'role', 'first_name', 'last_name', 'bio', 'avatar')
        read_only_fields = ('id', 'email', 'role')

class UserProfileUpdateSerializer(serializers.ModelSerializer):
    """
    Used specifically for updating profile details.
    Allows changing name, bio, and uploading a new avatar.
    """
    class Meta:
        model = User
        fields = ('first_name', 'last_name', 'bio', 'avatar','role')

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('email', 'password', 'role', 'first_name', 'last_name')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            role=validated_data.get('role', 'USER'),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        return user