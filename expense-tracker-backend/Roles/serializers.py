from rest_framework import serializers
from myapp.models import Role


class RoleSerializer(serializers.ModelSerializer):

    class Meta:

        model = Role

        fields = "__all__"

        read_only_fields = (
            "role_id",
            "organization",
            "created_at",
            "updated_at",
        )

    # -----------------------------
    # Create Role
    # -----------------------------

    def create(self, validated_data):

        request = self.context.get("request")

        return Role.objects.create(
            organization=request.user.organization,
            **validated_data
        )

    # -----------------------------
    # Update Role
    # -----------------------------

    def update(self, instance, validated_data):

        for attr, value in validated_data.items():

            setattr(instance, attr, value)

        instance.save()

        return instance

    # -----------------------------
    # Role Name Validation
    # -----------------------------

    def validate_role_name(self, value):

        value = value.strip().title()

        if not value:

            raise serializers.ValidationError(
                "Role name is required."
            )

        request = self.context.get("request")

        queryset = Role.objects.filter(
            organization=request.user.organization,
            role_name__iexact=value,
            is_active=True
        )

        # Ignore current role during update
        if self.instance:

            queryset = queryset.exclude(
                role_id=self.instance.role_id
            )

        if queryset.exists():

            raise serializers.ValidationError(
                "Role already exists in this organization."
            )

        return value