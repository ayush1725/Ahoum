import stripe
from django.conf import settings
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import viewsets, permissions, status, exceptions
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Booking
from .serializers import BookingSerializer

# Configure Stripe
stripe.api_key = settings.STRIPE_SECRET_KEY

@method_decorator(csrf_exempt, name='dispatch')
class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_throttles(self):
        if self.action == 'create':
            self.throttle_scope = 'booking_limit'
        return super().get_throttles()
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return Booking.objects.all()
        return Booking.objects.filter(user=user)

    def perform_create(self, serializer):
        session = serializer.validated_data['session']
        booking = serializer.save(user=self.request.user)

        if session.price > 0:
            try:
                # 1. Lock in the "no-redirect" requirement at creation
                intent = stripe.PaymentIntent.create(
                    amount=int(session.price * 100),
                    currency='usd',
                    automatic_payment_methods={
                        "enabled": True,
                        "allow_redirects": "never",
                    },
                    metadata={'booking_id': booking.id}
                )
                booking.stripe_payment_intent_id = intent['id']
                booking.save()
            except Exception as e:
                booking.delete()
                raise exceptions.APIException(f"Stripe Error: {str(e)}")

    @method_decorator(csrf_exempt)
    @action(detail=True, methods=['post'])
    def pay(self, request, pk=None):
        booking = self.get_object()
        
        if not booking.stripe_payment_intent_id:
            return Response({"error": "No payment intent found"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # 2. Confirm the intent. allow_redirects is already locked in from perform_create
            intent = stripe.PaymentIntent.confirm(
                booking.stripe_payment_intent_id,
                payment_method="pm_card_visa", # Default testing card
            )
            
            if intent.status == 'succeeded':
                booking.payment_status = 'COMPLETED'
                booking.status = 'CONFIRMED'
                booking.save()
                return Response({
                    "status": "Payment successful", 
                    "booking_id": booking.id,
                    "stripe_intent": intent.id
                })
            
            return Response({"status": intent.status})
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)