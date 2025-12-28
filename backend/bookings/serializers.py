from rest_framework import serializers
from .models import Booking
from course_sessions.models import Session

class BookingSerializer(serializers.ModelSerializer):
    # Read-only fields to prevent users from faking payments or prices
    price = serializers.DecimalField(source='session.price', max_digits=10, decimal_places=2, read_only=True)
    session_title = serializers.CharField(source='session.title', read_only=True)
    
    class Meta:
        model = Booking
        fields = [
            'id', 'session', 'session_title', 'price', 
            'status', 'payment_status', 'stripe_payment_intent_id', 
            'booked_at'
        ]
        read_only_fields = ['status', 'payment_status', 'stripe_payment_intent_id', 'booked_at']

    def validate_session(self, value):
        """Ensure the session actually exists and isn't in the past (optional logic)"""
        if not value:
            raise serializers.ValidationError("Session does not exist.")
        return value