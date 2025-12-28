from django.db import models
from django.conf import settings
from course_sessions.models import Session 

class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Pending'
        CONFIRMED = 'CONFIRMED', 'Confirmed'
        CANCELLED = 'CANCELLED', 'Cancelled'
        COMPLETED = 'COMPLETED', 'Completed'

    class PaymentStatus(models.TextChoices):
        UNPAID = 'UNPAID', 'Unpaid'
        PAID = 'PAID', 'Paid'
        REFUNDED = 'REFUNDED', 'Refunded'

    session = models.ForeignKey(
        Session, 
        on_delete=models.CASCADE, 
        related_name='bookings'
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='my_bookings'
    )
    
    # Booking State
    status = models.CharField(
        max_length=20, 
        choices=Status.choices, 
        default=Status.PENDING 
    )
    
    # Payment State
    payment_status = models.CharField(
        max_length=20, 
        choices=PaymentStatus.choices, 
        default=PaymentStatus.UNPAID
    )
    
    # Critical for connecting to Stripe later
    stripe_payment_intent_id = models.CharField(max_length=255, blank=True, null=True)

    booked_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-booked_at']
        # Removed unique_together to allow re-booking after cancellation

    def __str__(self):
        return f"{self.user} -> {self.session.title} [{self.status}]"