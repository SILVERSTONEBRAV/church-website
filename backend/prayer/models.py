from django.db import models
from django.contrib.auth.models import User

class PrayerWall(models.Model):
    STATUS_CHOICES = [
        ('ongoing', 'Ongoing'),
        ('answered', 'Answered'),
    ]
    
    title = models.CharField(max_length=200)
    content = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='wall_prayers', null=True, blank=True)
    author_name = models.CharField(max_length=100, blank=True)
    is_anonymous = models.BooleanField(default=False)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ongoing')
    testimony = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title
    
    @property
    def display_name(self):
        if self.is_anonymous:
            return "Anonymous"
        return self.author_name if self.author_name else (self.author.get_full_name() if self.author else "Anonymous")

class PrayerSupport(models.Model):
    SUPPORT_TYPES = [
        ('praying', 'Praying'),
        ('amen', 'Amen'),
    ]
    
    prayer = models.ForeignKey(PrayerWall, on_delete=models.CASCADE, related_name='supports')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    support_type = models.CharField(max_length=20, choices=SUPPORT_TYPES, default='praying')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['prayer', 'user', 'support_type']
    
    def __str__(self):
        return f"{self.user} - {self.support_type} - {self.prayer.title}"
