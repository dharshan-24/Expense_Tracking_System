from datetime import date
import os

from rest_framework import serializers
from django.db import transaction
from myapp.models import Expense,Claim

class ExpenseSerializer(serializers.ModelSerializer):

    class Meta:

        model = Expense

        fields = "__all__"

        read_only_fields = (
            "expense_id",
            "expense_number",
            "organization",
            "user",
            "created_by",
            "updated_by",
            "created_at",
            "updated_at",
            "status",
            "is_escalated",
            "is_active",
        )

   # -----------------------------------
# Create Expense
# -----------------------------------
    @transaction.atomic
    def create(self, validated_data):

        request = self.context.get("request")

        user = request.user

        validated_data["status"] = "Pending"

        expense = Expense.objects.create(
            user=user,
            created_by=user,
            updated_by=user,
            **validated_data
        )

        # -----------------------------------
        # Auto Create Claim
        # -----------------------------------

        from claims.serializers import ClaimSerializer

        claim_data = {

            "expense":expense.expense_id,
            "department": expense.department.department_id,
            "claim_amount": expense.amount,
            "claim_date": expense.expense_date,
            "claim_reason": expense.description or expense.expense_title,
        }

        serializer = ClaimSerializer(
            data=claim_data,
            context={
                "request": request
            }
        )

        serializer.is_valid(
            raise_exception=True
        )

        serializer.save()

        return expense
    # -----------------------------------
    # Update Expense
    # -----------------------------------

    def update(
        self,
        instance,
        validated_data
    ):

        request = self.context.get("request")

        for attr, value in validated_data.items():

            setattr(
                instance,
                attr,
                value
            )

        instance.updated_by = request.user

        instance.save()

        return instance

    # -----------------------------------
    # Expense Title Validation
    # -----------------------------------

    def validate_expense_title(
        self,
        value
    ):

        value = value.strip()

        if not value:

            raise serializers.ValidationError(
                "Expense title is required."
            )

        return value

    # -----------------------------------
    # Expense Type Validation
    # -----------------------------------

    def validate_expense_type(
        self,
        value
    ):

        value = value.strip()

        if not value:

            raise serializers.ValidationError(
                "Expense type is required."
            )

        return value

    # -----------------------------------
    # Amount Validation
    # -----------------------------------

    def validate_amount(
        self,
        value
    ):

        if value <= 0:

            raise serializers.ValidationError(
                "Expense amount must be greater than zero."
            )

        return value

    # -----------------------------------
    # Expense Date Validation
    # -----------------------------------

    def validate_expense_date(
        self,
        value
    ):

        if value > date.today():

            raise serializers.ValidationError(
                "Future date is not allowed."
            )

        return value

    # -----------------------------------
    # Attachment Validation
    # -----------------------------------

    def validate_attachment(
        self,
        value
    ):

        if not value:

            return value

        allowed_extensions = [

            ".pdf",
            ".jpg",
            ".jpeg",
            ".png"
        ]

        ext = os.path.splitext(
            value.name
        )[1].lower()

        if ext not in allowed_extensions:

            raise serializers.ValidationError(
                "Only PDF, JPG, JPEG and PNG files are allowed."
            )

        return value

    # -----------------------------------
    # Object Validation
    # -----------------------------------

    def validate(
        self,
        attrs
    ):

        request = self.context.get("request")

        user = request.user

        department = attrs.get("department")

        # Employee can create expenses
        # only for their own department

        if (
            user.role
            and user.role.role_name == "Employee"
            and department
            and user.department
            and department != user.department
        ):

            raise serializers.ValidationError(
                {
                    "department":
                    "Employees can create expenses only for their own department."
                }
            )

        # Manager can create expenses only
        # for departments they have access to
        if (
            user.role
            and user.role.role_name == "Manager"
            and department
            and hasattr(user, "department_access")
            and department not in user.department_access.all()
            and department != user.department
        ):

            raise serializers.ValidationError(
                {
                    "department":
                    (
                        "You don't have access to "
                        "this department."
                    )
                }
            )

        # Department should belong to
        # the logged-in organization

        if (
            department
            and department.organization != user.organization
        ):

            raise serializers.ValidationError(
                {
                    "department":
                    "Department does not belong to your organization."
                }
            )

        vendor = attrs.get("vendor")

        # Vendor should belong to
        # the logged-in organization

        if (
            vendor
            and vendor.organization != user.organization
        ):

            raise serializers.ValidationError(
                {
                    "vendor":
                    "Vendor does not belong to your organization."
                }
            )

        return attrs


class LoginSerializer(serializers.Serializer):

    email = serializers.EmailField()

    password = serializers.CharField()