
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User
from django.utils import timezone
from .models import Election, Candidate, Vote, VoterProfile, AuditLog
from .Serializers import ElectionSerializer, CandidateSerializer, VoteSerializer, VoterProfileSerializer, AuditLogSerializer, UserSerializer
from .Permissions import IsStaffOrReadOnly

class UserRegisterView(viewsets.GenericViewSet):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def register(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        email = request.data.get('email')
        voter_id = request.data.get('voter_id')
        if not username or not password or not voter_id:
            return Response({'detail':'username, password and voter_id required'}, status=400)
        if User.objects.filter(username=username).exists():
            return Response({'detail':'username exists'}, status=400)
        user = User.objects.create_user(username=username, password=password, email=email)
        VoterProfile.objects.create(user=user, voter_id=voter_id)
        AuditLog.objects.create(actor=user, action='register', details={'voter_id':voter_id})
        return Response({'detail':'user created'}, status=201)

class ElectionViewSet(viewsets.ModelViewSet):
    queryset = Election.objects.all()
    serializer_class = ElectionSerializer
    permission_classes = [IsAuthenticated & IsStaffOrReadOnly]

    @action(detail=True, methods=['get'], permission_classes=[IsAuthenticated])
    def status(self, request, pk=None):
        election = self.get_object()
        now = timezone.now()
        ok = election.is_published and election.start_time <= now <= election.end_time
        return Response({'can_vote': ok})

class CandidateViewSet(viewsets.ModelViewSet):
    queryset = Candidate.objects.all()
    serializer_class = CandidateSerializer
    permission_classes = [IsAuthenticated & IsStaffOrReadOnly]

class VoteViewSet(viewsets.ModelViewSet):
    queryset = Vote.objects.all()
    serializer_class = VoteSerializer
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):
        user = request.user
        election_id = request.data.get('election')
        candidate_id = request.data.get('candidate')
        if not election_id or not candidate_id:
            return Response({'detail':'election and candidate required'}, status=400)
        election = get_object_or_404(Election, pk=election_id)
        now = timezone.now()
        if not (election.is_published and election.start_time <= now <= election.end_time):
            return Response({'detail':'election not open'}, status=400)
        if Vote.objects.filter(voter=user, election=election).exists():
            return Response({'detail':'already voted'}, status=400)
        candidate = get_object_or_404(Candidate, pk=candidate_id, election=election)
        vote = Vote.objects.create(voter=user, election=election, candidate=candidate)
        AuditLog.objects.create(actor=user, action='vote_cast', details={'election': election.id, 'candidate': candidate.id})
        return Response(VoteSerializer(vote).data, status=201)

class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditLog.objects.all().order_by('-timestamp')
    serializer_class = AuditLogSerializer

    def get_permissions(self):
        # only staff can get all logs; others only see their own
        from rest_framework.permissions import IsAdminUser
        if self.request.user.is_staff:
            return [IsAdminUser()]
        return [IsAuthenticated()]
    def get_queryset(self):
        user = self.request.user
        if user.is_staff:
            return super().get_queryset()
        return super().get_queryset().filter(actor=user)

