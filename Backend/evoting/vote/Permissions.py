# voting/permissions.py
from rest_framework import permissions
from django.utils import timezone

class IsStaffOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_staff

class ElectionOpenPermission(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        # obj is Election
        now = timezone.now()
        return obj.is_published and obj.start_time <= now <= obj.end_time
