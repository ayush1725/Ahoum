from django.db import models
from django.conf import settings
from django.core.exceptions import ValidationError

class Session(models.Model):
    # Link to the Creator (User)
    creator = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='created_sessions'
    )
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    
    # Scheduling
    start_time = models.DateTimeField()
    duration_minutes = models.PositiveIntegerField(default=60)
    
    price = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Virtual Meeting Link
    meet_link = models.URLField(help_text="Link to the video call (Zoom/Meet)")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def clean(self):
        if self.start_time and self.duration_minutes and self.duration_minutes <= 0:
            raise ValidationError("Duration must be a positive number.")

    def __str__(self):
        return f"{self.title} by {self.creator}"