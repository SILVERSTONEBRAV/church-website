from django.db import models
from cloudinary.models import CloudinaryField

# ... (all your existing models above)

class SocialLink(models.Model):
    platform = models.CharField(max_length=50, help_text="e.g., Facebook, Twitter, Instagram")
    url = models.URLField()
    icon = models.CharField(max_length=50, help_text="Font Awesome icon class")
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return self.platform


class EmailSettings(models.Model):
    """Admin-configurable SMTP email settings"""
    smtp_host = models.CharField(max_length=255, default='smtp.gmail.com')
    smtp_port = models.IntegerField(default=587)
    smtp_username = models.CharField(max_length=255, blank=True)
    smtp_password = models.CharField(max_length=255, blank=True)
    smtp_use_tls = models.BooleanField(default=True)
    from_email = models.EmailField(default='noreply@ctkcatholic.org')
    from_name = models.CharField(max_length=100, default='Christ The King Catholic')
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Email Setting"
        verbose_name_plural = "Email Settings"
    
    def __str__(self):
        return f"SMTP: {self.smtp_host}"
    
    @classmethod
    def get_settings(cls):
        settings, _ = cls.objects.get_or_create(pk=1)
        return settings
