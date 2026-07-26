from rest_framework import serializers

from myapp.models import Department


class DepartmentSerializer(serializers.ModelSerializer):

    class Meta:

        model = Department

        fields = "__all__"

        read_only_fields = (
            "department_id",
            "organization",
            "created_at",
            "updated_at",
        )

    # ----------------------------------
    # Create Department
    # ----------------------------------

    def create(self, validated_data):

        request = self.context.get("request")

        return Department.objects.create(
            organization=request.user.organization,
            **validated_data
        )

    # ----------------------------------
    # Update Department
    # ----------------------------------

    def update(
        self,
        instance,
        validated_data
    ):

        for attr, value in validated_data.items():

            setattr(
                instance,
                attr,
                value
            )

        instance.save()

        return instance

    # ----------------------------------
    # Department Name Validation
    # ----------------------------------

    def validate_department_name(
        self,
        value
    ):

        value = value.strip().title()

        if not value:

            raise serializers.ValidationError(
                "Department name is required."
            )

        request = self.context.get("request")

        queryset = Department.objects.filter(
            organization=request.user.organization,
            department_name__iexact=value,
            is_active=True
        )

        if self.instance:

            queryset = queryset.exclude(
                department_id=self.instance.department_id
            )

        if queryset.exists():

            raise serializers.ValidationError(
                "Department already exists in this organization."
            )

        return value

    # ----------------------------------
    # Department Head Validation
    # ----------------------------------

    def validate_department_head(
        self,
        value
    ):

        # Department Head is optional

        if value is None:

            return value

        request = self.context.get("request")

        # ----------------------------------
        # Must belong to same organization
        # ----------------------------------

        if value.organization != request.user.organization:

            raise serializers.ValidationError(
                "Department Head must belong to your organization."
            )

        # ----------------------------------
        # Must have a role
        # ----------------------------------

        if value.role is None:

            raise serializers.ValidationError(
                "Selected user has no role assigned."
            )

        # ----------------------------------
        # Only Manager can be Department Head
        # ----------------------------------

        if value.role.role_name != "Manager":

            raise serializers.ValidationError(
                "Only a Manager can be assigned as Department Head."
            )

        return value