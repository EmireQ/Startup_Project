from django.db import models

# Create your models here.

class StartupProfile(models.Model):
    problem_statement = models.TextField()
    target_customers = models.CharField(max_length=255)
    product_description = models.TextField()
    key_differentiator = models.CharField(max_length=255)

    def __str__(self):
        return self.problem_statement
