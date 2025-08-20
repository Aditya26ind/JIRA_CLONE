from rest_framework import viewsets, permissions
from .models import Comment
from .serializers import CommentSerializer

class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = Comment.objects.all().order_by('created_at')
        issue_id = self.request.query_params.get('issue')
        
        if issue_id:
            queryset = queryset.filter(issue_id=issue_id)
            
        return queryset