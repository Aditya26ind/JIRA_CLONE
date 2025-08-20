from django.db import models
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import ProjectInvite
from .serializers import ProjectInviteSerializer

class ProjectInviteViewSet(viewsets.ModelViewSet):
    queryset = ProjectInvite.objects.all()
    serializer_class = ProjectInviteSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        # Show invites sent by user or received by user
        return ProjectInvite.objects.filter(
            models.Q(invited_by=user) | models.Q(invited_user=user)
        ).distinct()
    
    @action(detail=True, methods=['post'])
    def accept(self, request, pk=None):
        invite = self.get_object()
        
        # Only the invited user can accept
        if invite.invited_user != request.user:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
        
        if invite.status != 'pending':
            return Response({'error': 'Invite is not pending'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Accept the invite
        invite.status = 'accepted'
        invite.save()
        
        # Add user to project members
        invite.project.members.add(invite.invited_user)
        
        return Response({'status': 'Invite accepted'}, status=status.HTTP_200_OK)
    
    @action(detail=True, methods=['post'])
    def decline(self, request, pk=None):
        invite = self.get_object()
        
        # Only the invited user can decline
        if invite.invited_user != request.user:
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
        
        if invite.status != 'pending':
            return Response({'error': 'Invite is not pending'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Decline the invite
        invite.status = 'declined'
        invite.save()
        
        return Response({'status': 'Invite declined'}, status=status.HTTP_200_OK)
    
    @action(detail=False, methods=['get'])
    def received(self, request):
        """Get invites received by the current user"""
        invites = ProjectInvite.objects.filter(
            invited_user=request.user,
            status='pending'
        ).order_by('-created_at')
        
        serializer = self.get_serializer(invites, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def sent(self, request):
        """Get invites sent by the current user"""
        invites = ProjectInvite.objects.filter(
            invited_by=request.user
        ).order_by('-created_at')
        
        serializer = self.get_serializer(invites, many=True)
        return Response(serializer.data)
