from django.core.validators import validate_email
from django.core.exceptions import ValidationError

from rest_framework import serializers

from myapp.models import Vendor


class VendorSerializer(serializers.ModelSerializer):

    class Meta:

        model = Vendor

        fields = "__all__"

        read_only_fields = (
            "vendor_id",
            "organization",
            "created_at",
            "updated_at",
        )

    # ----------------------------------
    # Create Vendor
    # ----------------------------------

    def create(self, validated_data):

        request = self.context.get("request")

        return Vendor.objects.create(
            organization=request.user.organization,
            **validated_data
        )

    # ----------------------------------
    # Update Vendor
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
    # Vendor Name Validation
    # ----------------------------------

    def validate_vendor_name(
        self,
        value
    ):

        value = value.strip()

        if not value:

            raise serializers.ValidationError(
                "Vendor name is required."
            )

        request = self.context.get("request")

        if request:

            queryset = Vendor.objects.filter(
                organization=request.user.organization,
                vendor_name__iexact=value,
                is_active=True
            )

            if self.instance:

                queryset = queryset.exclude(
                    vendor_id=self.instance.vendor_id
                )

            if queryset.exists():

                raise serializers.ValidationError(
                    "Vendor already exists in this organization."
                )

        return value

    # ----------------------------------
    # Category Validation
    # ----------------------------------

    def validate_category(
        self,
        value
    ):

        if not value:

            raise serializers.ValidationError(
                "Category is required."
            )

        return value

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
    # Email Validation
    # ----------------------------------

    def validate_email(
        self,
        value
    ):

        try:

            validate_email(value)

        except ValidationError:

            raise serializers.ValidationError(
                "Enter a valid email address."
            )

        return value.lower()

    # ----------------------------------
    # Object Validation
    # ----------------------------------

    def validate(
        self,
        attrs
    ):

        request = self.context.get("request")

        if request:

            organization = request.user.organization

            if self.instance:

                if (
                    self.instance.organization
                    != organization
                ):

                    raise serializers.ValidationError(
                        "Vendor does not belong to your organization."
                    )

        return attrs