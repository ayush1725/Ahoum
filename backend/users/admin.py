from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser

class CustomUserAdmin(UserAdmin):
    model = CustomUser
    # Add your new fields to the admin forms
    fieldsets = list(UserAdmin.fieldsets) + [
        (None, {'fields': ('role', 'bio', 'avatar')}),
    ]
    add_fieldsets = UserAdmin.add_fieldsets + (
        (None, {'fields': ('role', 'bio', 'avatar')}),
    )
    list_display = ['email', 'first_name', 'last_name', 'role', 'is_staff']

admin.site.register(CustomUser, CustomUserAdmin)