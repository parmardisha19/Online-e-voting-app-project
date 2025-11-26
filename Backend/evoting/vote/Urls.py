# voting/urls.py
from django.urls import path, include
from rest_framework import routers
from .views import ElectionViewSet, CandidateViewSet, VoteViewSet, UserRegisterView, AuditLogViewSet
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = routers.DefaultRouter()
router.register(r'elections', ElectionViewSet, basename='election')
router.register(r'candidates', CandidateViewSet, basename='candidate')
router.register(r'votes', VoteViewSet, basename='vote')
router.register(r'audit', AuditLogViewSet, basename='audit')
router.register(r'auth', UserRegisterView, basename='auth')  # for register action

urlpatterns = [
    path('', include(router.urls)),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
