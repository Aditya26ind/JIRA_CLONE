from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Issue, Attachment
from .serializers import IssueSerializer, AttachmentSerializer

class IssueViewSet(viewsets.ModelViewSet):
    queryset = Issue.objects.all()
    serializer_class = IssueSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(reporter=self.request.user)

    def get_queryset(self):
        queryset = Issue.objects.all().order_by('order', '-created_at')
        project_id = self.request.query_params.get('project')
        status = self.request.query_params.get('status')
        
        if project_id:
            queryset = queryset.filter(project_id=project_id)
        if status:
            queryset = queryset.filter(status=status)
            
        return queryset

    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        issue = self.get_object()
        new_status = request.data.get('status')
        
        if new_status in dict(Issue.STATUS):
            issue.status = new_status
            # Update order if provided
            if 'order' in request.data:
                issue.order = request.data['order']
            issue.save()
            
            serializer = self.get_serializer(issue)
            return Response(serializer.data)
        
        return Response({'error': 'Invalid status'}, status=400)

class AttachmentViewSet(viewsets.ModelViewSet):
    queryset = Attachment.objects.all()
    serializer_class = AttachmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)

    def get_queryset(self):
        queryset = Attachment.objects.all()
        issue_id = self.request.query_params.get('issue')
        
        if issue_id:
            queryset = queryset.filter(issue_id=issue_id)
            
        return queryset