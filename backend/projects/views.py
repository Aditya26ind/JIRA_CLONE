from django.db import models
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .models import Project, ProjectInvite
from .serializers import ProjectSerializer, ProjectInviteSerializer

User = get_user_model()

class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def get_queryset(self):
        user = self.request.user
        return Project.objects.filter(
            models.Q(created_by=user) | models.Q(members=user)
        ).distinct()

    @action(detail=True, methods=['post'])
    def invite_user(self, request, pk=None):
        project = self.get_object()
        user_id = request.data.get('user_id')
        
        if not user_id:
            return Response({'error': 'user_id required'}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            user = User.objects.get(id=user_id)
            
            # Check if user is already a member
            if project.members.filter(id=user_id).exists():
                return Response({'error': 'User is already a member'}, status=status.HTTP_400_BAD_REQUEST)
            
            # Check if invite already exists
            existing_invite = ProjectInvite.objects.filter(project=project, invited_user=user).first()
            if existing_invite:
                if existing_invite.status == 'pending':
                    return Response({'error': 'Invite already sent'}, status=status.HTTP_400_BAD_REQUEST)
                else:
                    # Update existing invite to pending
                    existing_invite.status = 'pending'
                    existing_invite.invited_by = request.user
                    existing_invite.save()
            else:
                # Create new invite
                existing_invite = ProjectInvite.objects.create(
                    project=project,
                    invited_user=user,
                    invited_by=request.user
                )
            
            serializer = ProjectInviteSerializer(existing_invite)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
            
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=True, methods=['post'])
    def add_member(self, request, pk=None):
        project = self.get_object()
        user_id = request.data.get('user_id')
        
        if user_id:
            try:
                user = User.objects.get(id=user_id)
                project.members.add(user)
                return Response({'status': 'member added'})
            except User.DoesNotExist:
                return Response({'error': 'User not found'}, status=400)
        
        return Response({'error': 'user_id required'}, status=400)

    @action(detail=True, methods=['post'])
    def remove_member(self, request, pk=None):
        project = self.get_object()
        user_id = request.data.get('user_id')
        
        if user_id:
            try:
                from django.contrib.auth import get_user_model
                User = get_user_model()
                user = User.objects.get(id=user_id)
                project.members.remove(user)
                return Response({'status': 'member removed'})
            except User.DoesNotExist:
                return Response({'error': 'User not found'}, status=400)
        
        return Response({'error': 'user_id required'}, status=400)