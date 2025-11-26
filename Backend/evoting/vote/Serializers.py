# voting/serializers.py
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Election, Candidate, Vote, VoterProfile, AuditLog

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id','username','email','is_staff')

class VoterProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = VoterProfile
        fields = ('user','voter_id','is_verified')

class CandidateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Candidate
        fields = ('id','name','manifesto')

class ElectionSerializer(serializers.ModelSerializer):
    candidates = CandidateSerializer(many=True, read_only=True)
    class Meta:
        model = Election
        fields = ('id','name','description','start_time','end_time','is_published','candidates')

class VoteSerializer(serializers.ModelSerializer):
    voter = serializers.PrimaryKeyRelatedField(read_only=True)
    class Meta:
        model = Vote
        fields = ('id','voter','election','candidate','created_at')

class AuditLogSerializer(serializers.ModelSerializer):
    actor = UserSerializer(read_only=True)
    class Meta:
        model = AuditLog
        fields = ('id','actor','action','details','timestamp')
