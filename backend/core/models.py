from django.db import models
from cloudinary.models import CloudinaryField

# Existing models: Offering, Rota, BibleVerse, GalleryItem
class Offering(models.Model):
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    donor_name = models.CharField(max_length=200, blank=True, null=True)
    date = models.DateField()
    note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Offering on {self.date}"

class Rota(models.Model):
    title = models.CharField(max_length=200)
    date = models.DateField()
    details = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.date}"

class BibleVerse(models.Model):
    verse_text = models.TextField()
    reference = models.CharField(max_length=100)
    date = models.DateField(unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.reference

class GalleryItem(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = CloudinaryField('image', blank=True, null=True)
    video = CloudinaryField('video', blank=True, null=True)
    video_url = models.URLField(blank=True, null=True)  # YouTube/Vimeo links
    date = models.DateField()
    tags = models.CharField(max_length=500, blank=True, null=True)  # Comma-separated tags
    category = models.CharField(max_length=100, blank=True, null=True)
    event_name = models.CharField(max_length=200, blank=True, null=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
    def get_tags_list(self):
        return [tag.strip() for tag in self.tags.split(',')] if self.tags else []

# New models
class PrayerRequest(models.Model):
    request = models.TextField()
    name = models.CharField(max_length=200, blank=True, null=True)
    is_anonymous = models.BooleanField(default=False)
    date_submitted = models.DateTimeField(auto_now_add=True)
    is_approved = models.BooleanField(default=False)

    def __str__(self):
        return f"Prayer from {self.name or 'Anonymous'}"

class LiturgicalEvent(models.Model):
    name = models.CharField(max_length=200)  # e.g., "Advent Sunday"
    date = models.DateField()
    color = models.CharField(max_length=50)  # e.g., "Purple"
    description = models.TextField()

    def __str__(self):
        return self.name

class News(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    image = CloudinaryField('image', blank=True, null=True)
    image_url = models.URLField(blank=True, null=True, help_text="Alternative: paste image URL instead of uploading")
    video = CloudinaryField('video', blank=True, null=True)
    video_url = models.URLField(blank=True, null=True, help_text="Alternative: paste video URL (YouTube, etc.) instead of uploading")
    date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class VolunteerSlot(models.Model):
    title = models.CharField(max_length=200)  # e.g., "Reader"
    event = models.ForeignKey('events.Event', on_delete=models.CASCADE, null=True, blank=True)
    rota = models.ForeignKey('core.Rota', on_delete=models.CASCADE, null=True, blank=True)
    volunteer_name = models.CharField(max_length=200, blank=True, null=True)
    date = models.DateField()

    def __str__(self):
        return f"{self.title} - {self.date}"

class Stream(models.Model):
    title = models.CharField(max_length=200)
    video_url = models.URLField()  # e.g., YouTube link
    date = models.DateTimeField()
    is_live = models.BooleanField(default=False)
    youtube_id = models.CharField(max_length=100, blank=True, null=True)
    facebook_id = models.CharField(max_length=100, blank=True, null=True)
    viewer_count = models.IntegerField(default=0)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.title

class DirectoryEntry(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField(blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    is_public = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class Ministry(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    leader = models.CharField(max_length=200)
    meeting_time = models.CharField(max_length=200)

    def __str__(self):
        return self.name

class LectionaryReading(models.Model):
    date = models.DateField()
    old_testament = models.CharField(max_length=100)
    psalm = models.CharField(max_length=100)
    epistle = models.CharField(max_length=100)
    gospel = models.CharField(max_length=100)

    def __str__(self):
        return f"Readings for {self.date}"

class SermonNote(models.Model):
    sermon = models.ForeignKey('sermons.Sermon', on_delete=models.CASCADE)
    file = CloudinaryField('file', blank=True, null=True)  # PDF or text
    description = models.TextField()

    def __str__(self):
        return f"Note for {self.sermon.title}"

class Feedback(models.Model):
    name = models.CharField(max_length=200, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    message = models.TextField()
    date_submitted = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Feedback from {self.name or 'Anonymous'}"

# New comprehensive models
class SystemSettings(models.Model):
    """Global system settings and API keys"""
    key = models.CharField(max_length=100, unique=True)
    value = models.TextField()
    is_encrypted = models.BooleanField(default=False)
    category = models.CharField(max_length=50)  # payment, streaming, notification, etc.
    is_demo_mode = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name_plural = "System Settings"
    
    def __str__(self):
        return f"{self.key} ({self.category})"

class VirtualAttendance(models.Model):
    """Track virtual service attendance"""
    stream = models.ForeignKey(Stream, on_delete=models.CASCADE)
    user = models.ForeignKey('auth.User', on_delete=models.CASCADE, null=True, blank=True)
    session_id = models.CharField(max_length=100)  # For anonymous users
    joined_at = models.DateTimeField(auto_now_add=True)
    left_at = models.DateTimeField(null=True, blank=True)
    watch_duration = models.IntegerField(default=0)  # in seconds
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.user or self.session_id} - {self.stream.title}"

class DonationCategory(models.Model):
    """Categories for donations"""
    name = models.CharField(max_length=100)
    description = models.TextField()
    is_active = models.BooleanField(default=True)
    target_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    current_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    class Meta:
        verbose_name_plural = "Donation Categories"
    
    def __str__(self):
        return self.name

class Donation(models.Model):
    """Individual donation records"""
    PAYMENT_METHOD_CHOICES = [
        ('mpesa', 'M-Pesa'),
        ('paypal', 'PayPal'),
        ('stripe', 'Credit/Debit Card'),
        ('bank', 'Bank Transfer'),
    ]
    
    category = models.ForeignKey(DonationCategory, on_delete=models.SET_NULL, null=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    donor_name = models.CharField(max_length=200, blank=True, null=True)
    donor_email = models.EmailField(blank=True, null=True)
    donor_phone = models.CharField(max_length=20, blank=True, null=True)
    payment_method = models.CharField(max_length=20, choices=PAYMENT_METHOD_CHOICES)
    transaction_id = models.CharField(max_length=200, unique=True)
    proof_of_payment = CloudinaryField('image', blank=True, null=True) # For offline payments
    is_anonymous = models.BooleanField(default=False)
    is_recurring = models.BooleanField(default=False)
    status = models.CharField(max_length=20, default='pending')  # pending, completed, failed
    date = models.DateTimeField(auto_now_add=True)
    notes = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f"{self.donor_name or 'Anonymous'} - {self.amount}"

class Notification(models.Model):
    """Notification system"""
    NOTIFICATION_TYPE_CHOICES = [
        ('email', 'Email'),
        ('sms', 'SMS'),
        ('push', 'Push Notification'),
    ]
    
    user = models.ForeignKey('auth.User', on_delete=models.CASCADE, null=True, blank=True)
    title = models.CharField(max_length=200)
    message = models.TextField()
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPE_CHOICES)
    is_read = models.BooleanField(default=False)
    sent_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.title} - {self.user}"

class Member(models.Model):
    """Extended member profile"""
    user = models.OneToOneField('auth.User', on_delete=models.CASCADE)
    phone = models.CharField(max_length=20, blank=True, null=True)
    date_of_birth = models.DateField(null=True, blank=True)
    address = models.TextField(blank=True, null=True)
    member_since = models.DateField(auto_now_add=True)
    qr_code = models.CharField(max_length=100, unique=True, blank=True, null=True)
    baptism_date = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.user.get_full_name() or self.user.username}"

# --- NEW MODELS FOR COMPLETE ADMIN DASHBOARD ---

# 1. Member Management
class SundaySchool(models.Model):
    student_name = models.CharField(max_length=200)
    parent_name = models.CharField(max_length=200)
    parent_contact = models.CharField(max_length=20)
    age = models.IntegerField()
    class_level = models.CharField(max_length=50) # e.g., "Beginner", "Intermediate"
    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.student_name

class Visitor(models.Model):
    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20, blank=True, null=True)
    visit_date = models.DateField()
    purpose = models.TextField(blank=True, null=True)
    follow_up_required = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class Dedication(models.Model):
    child_name = models.CharField(max_length=200)
    parent_names = models.CharField(max_length=200)
    date_requested = models.DateField()
    ceremony_date = models.DateField(null=True, blank=True)
    is_approved = models.BooleanField(default=False)

    def __str__(self):
        return f"Dedication: {self.child_name}"

class Catechism(models.Model):
    student_name = models.CharField(max_length=200)
    level = models.CharField(max_length=100) # e.g., "Confirmation", "First Communion"
    start_date = models.DateField()
    status = models.CharField(max_length=50, default='In Progress')

    def __str__(self):
        return f"{self.student_name} - {self.level}"

# 2. Finance
class Pledge(models.Model):
    member = models.ForeignKey(Member, on_delete=models.SET_NULL, null=True, blank=True)
    name = models.CharField(max_length=200, blank=True, null=True) # For non-members
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    purpose = models.CharField(max_length=200) # e.g., "Building Fund"
    date_pledged = models.DateField()
    deadline = models.DateField(null=True, blank=True)
    is_fulfilled = models.BooleanField(default=False)

    def __str__(self):
        return f"Pledge: {self.amount} by {self.name or self.member}"

class Expense(models.Model):
    title = models.CharField(max_length=200)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    category = models.CharField(max_length=100) # e.g., "Utilities", "Maintenance"
    date_incurred = models.DateField()
    approved_by = models.ForeignKey('auth.User', on_delete=models.SET_NULL, null=True)
    receipt = CloudinaryField('receipt', blank=True, null=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.title} - {self.amount}"

class Account(models.Model):
    name = models.CharField(max_length=200) # e.g., "General Fund", "Development Fund"
    account_number = models.CharField(max_length=50)
    bank_name = models.CharField(max_length=100)
    balance = models.DecimalField(max_digits=15, decimal_places=2, default=0.00)

    def __str__(self):
        return f"{self.name} ({self.bank_name})"

class Bank(models.Model):
    name = models.CharField(max_length=100)
    branch = models.CharField(max_length=100)
    contact_person = models.CharField(max_length=200, blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return self.name

class AssetCategory(models.Model):
    name = models.CharField(max_length=100)
    
    class Meta:
        verbose_name_plural = "Asset Categories"

    def __str__(self):
        return self.name

class Asset(models.Model):
    name = models.CharField(max_length=200)
    category = models.ForeignKey(AssetCategory, on_delete=models.SET_NULL, null=True)
    purchase_date = models.DateField()
    cost = models.DecimalField(max_digits=12, decimal_places=2)
    condition = models.CharField(max_length=50) # e.g., "Good", "Needs Repair"
    location = models.CharField(max_length=100)
    serial_number = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.name

# 3. Communications
class SMSMessage(models.Model):
    recipient_group = models.CharField(max_length=50) # e.g., "All Members", "Choir"
    message = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, default='Sent')

    def __str__(self):
        return f"SMS to {self.recipient_group} at {self.sent_at}"

class Meeting(models.Model):
    title = models.CharField(max_length=200)
    date = models.DateTimeField()
    location = models.CharField(max_length=200)
    agenda = models.TextField()
    minutes = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.title

# 4. Services
class SubParish(models.Model):
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    leader = models.CharField(max_length=200)
    meeting_day = models.CharField(max_length=50)

    class Meta:
        verbose_name_plural = "Sub Parishes"

    def __str__(self):
        return self.name

class Jumuiya(models.Model):
    name = models.CharField(max_length=200)
    patron_saint = models.CharField(max_length=200)
    leader = models.CharField(max_length=200)

    def __str__(self):
        return self.name

class ServiceProgram(models.Model):
    title = models.CharField(max_length=200)
    date = models.DateField()
    file = CloudinaryField('file', blank=True, null=True) # PDF of program

    def __str__(self):
        return f"{self.title} - {self.date}"

class Project(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    budget = models.DecimalField(max_digits=15, decimal_places=2)
    status = models.CharField(max_length=50, default='Planned') # Planned, In Progress, Completed

    def __str__(self):
        return self.name

# 5. Resources
class Wedding(models.Model):
    groom_name = models.CharField(max_length=200)
    bride_name = models.CharField(max_length=200)
    wedding_date = models.DateField()
    status = models.CharField(max_length=50, default='Scheduled')

    def __str__(self):
        return f"{self.groom_name} & {self.bride_name}"

class JobOpportunity(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    requirements = models.TextField()
    deadline = models.DateField()
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name_plural = "Job Opportunities"

    def __str__(self):
        return self.title

# 6. HR
class Employee(models.Model):
    user = models.OneToOneField('auth.User', on_delete=models.SET_NULL, null=True, blank=True)
    full_name = models.CharField(max_length=200)
    position = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    hire_date = models.DateField()
    salary = models.DecimalField(max_digits=10, decimal_places=2)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.full_name

class PayrollEntry(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    month = models.DateField() # Use first day of month
    basic_salary = models.DecimalField(max_digits=10, decimal_places=2)
    allowances = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    deductions = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    net_salary = models.DecimalField(max_digits=10, decimal_places=2)
    is_paid = models.BooleanField(default=False)
    payment_date = models.DateField(null=True, blank=True)

    class Meta:
        verbose_name_plural = "Payroll Entries"

    def __str__(self):
        return f"{self.employee} - {self.month.strftime('%B %Y')}"

# 7. Social Media & Settings
class SocialLink(models.Model):
    PLATFORM_CHOICES = [
        ('facebook', 'Facebook'),
        ('tiktok', 'TikTok'),
        ('whatsapp', 'WhatsApp'),
        ('instagram', 'Instagram'),
        ('youtube', 'YouTube'),
        ('email', 'Email'),
        ('twitter', 'X (Twitter)'),
        ('linkedin', 'LinkedIn'),
    ]
    platform = models.CharField(max_length=50, choices=PLATFORM_CHOICES)
    url = models.URLField()
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.platform

# Update Donation model for offline proof
# Note: Since Donation is already defined above, we can't easily "re-open" it in this file without
# potentially causing issues if we were using a real migration system, but here we are editing the file.
# I will assume the previous Donation model definition is what we have. 
# To add fields to it, I should have edited the existing Donation class.
# Since I am appending, I cannot modify the class above.
# I will use a separate tool call to modify the Donation class specifically.

