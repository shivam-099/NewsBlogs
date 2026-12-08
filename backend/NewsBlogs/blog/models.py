from django.db import models

# Create your models here.
class News(models.Model):
    title = models.CharField(max_length=500)
    author = models.CharField(max_length=200)
    content = models.TextField()
    genre = models.CharField(max_length=100)
    short_description = models.CharField(max_length=1000, blank=True, null=True)
    publish_at = models.DateTimeField(auto_now_add=True,blank=True, null=True)
    image = models.ImageField(upload_to='media/', null=True, blank=True)

    def __str__(self):
        return self.title