from django.contrib.auth.models import User
from rest_framework import serializers


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'})
    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):   #automatically validate the fields 

        # User.objects.create() - stores password as plaintext
        # User.objects.create_user() - automatically hash the password

        # User.objects.create_user(**validated_data) - pass all the fields in validated_data

        user = User.objects.create_user(
            validated_data['username'],
            validated_data['email'],
            validated_data['password']
        )

        return user