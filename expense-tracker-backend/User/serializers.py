from rest_framework import serializers

from myapp.models import User


class UserSerializer(serializers.ModelSerializer):

    class Meta:

        model = User

        fields = "__all__"   

        read_only_fields = (
            "user_id",
            "organization",
        )

    # ----------------------------------
    # Create User
    # ----------------------------------

    def create(self, validated_data):

        department_access = validated_data.pop(
            "department_access",
            []
        )

        user = User.objects.create(
            **validated_data
        )

        user.department_access.set(
            department_access
        )

        return user

    # ----------------------------------
    # Update User
    # ----------------------------------

    def update(
        self,
        instance,
        validated_data
    ):

        department_access = validated_data.pop(
            "department_access",
            None
        )

        for attr, value in validated_data.items():

            setattr(
                instance,
                attr,
                value
            )

        instance.save()

        if department_access is not None:

            instance.department_access.set(
                department_access
            )

        return instance

    # ----------------------------------
    # Email Validation
    # ----------------------------------

    def validate_email(
        self,
        value
    ):

        email = value.lower()

        request = self.context.get(
            "request"
        )

        if request:

            organization = request.user.organization

            users = User.objects.filter(
                organization=organization,
                email=email
            )

        else:

            users = User.objects.filter(
                email=email
            )

        if self.instance:

            users = users.exclude(
                user_id=self.instance.user_id
            )

        if users.exists():

            raise serializers.ValidationError(
                "Email already exists in this organization."
            )

        return email

    # ----------------------------------
    # Mobile Validation
    # ----------------------------------

    def validate_mobile(
        self,
        value
    ):

        if not value.isdigit():

            raise serializers.ValidationError(
                "Mobile number must contain only digits."
            )

        if len(value) != 10:

            raise serializers.ValidationError(
                "Mobile number must be exactly 10 digits."
            )

        return value

    # ----------------------------------
    # Password Validation
    # ----------------------------------

    def validate_password(
        self,
        value
    ):

        if len(value) < 6:

            raise serializers.ValidationError(
                "Password must be at least 6 characters."
            )

        return value