
from datetime import date
from rest_framework import serializers
from myapp.models import (
    Claim,
    Expense
)


class ClaimSerializer(serializers.ModelSerializer):

    class Meta:

        model = Claim

        fields = "__all__"

        read_only_fields = (

            "claim_id",

            "claim_number",

            "organization",

            "user",

            "created_by",

            "updated_by",

            "status",

            "approval_stage",

            "manager_approved_by",

            "manager_approved_at",

            "admin_approved_by",

            "admin_approved_at",

            "super_admin_approved_by",

            "super_admin_approved_at",

            "created_at",

            "updated_at",
        )

    # ---------------------------------------
    # CREATE
    # ---------------------------------------

    def create(self, validated_data):

        request = self.context["request"]

        user = request.user

        validated_data["organization"] = (
            user.organization
        )

        validated_data["user"] = user

        validated_data["created_by"] = user

        validated_data["updated_by"] = user

        approval = Claim.get_approval_details(
            user.role.role_name
        )

        validated_data["status"] = approval["status"]

        validated_data["approval_stage"] = approval["approval_stage"]

        claim_obj = Claim.objects.create(
             **validated_data
        )

        if claim_obj.status == "Approved":
            expense = claim_obj.expense
            expense.status = "Approved"
            expense.save()
        elif claim_obj.status == "Rejected":
            expense = claim_obj.expense
            expense.status = "Rejected"
            expense.save()

        return claim_obj

    # ---------------------------------------
    # UPDATE
    # ---------------------------------------

    def update(
        self,
        instance,
        validated_data
    ):

        request = self.context["request"]

        validated_data["updated_by"] = (
            request.user
        )

        return super().update(
            instance,
            validated_data
        )

    # ---------------------------------------
    # CLAIM AMOUNT
    # ---------------------------------------

    def validate_claim_amount(
        self,
        value
    ):

        if value <= 0:

            raise serializers.ValidationError(
                "Claim amount must be greater than zero."
            )

        return value

    # ---------------------------------------
    # CLAIM DATE
    # ---------------------------------------

    def validate_claim_date(
        self,
        value
    ):

        if value > date.today():

            raise serializers.ValidationError(
                "Future claim date is not allowed."
            )

        return value

    # ---------------------------------------
    # CLAIM REASON
    # ---------------------------------------

    def validate_claim_reason(
        self,
        value
    ):

        if not value.strip():

            raise serializers.ValidationError(
                "Claim reason is required."
            )

        return value

    # ---------------------------------------
    # OBJECT VALIDATION
    # ---------------------------------------

    def validate(
        self,
        attrs
    ):

        request = self.context["request"]

        user = request.user

        expense = attrs.get("expense")

        # ----------------------------
        # Expense Required
        # ----------------------------

        if not expense:

            raise serializers.ValidationError(
                {
                    "expense":
                    "Expense is required."
                }
            )

        # ----------------------------
        # Expense Organization
        # ----------------------------

        if expense.organization != user.organization:

            raise serializers.ValidationError(
                {
                    "expense":
                    "Expense does not belong to your organization."
                }
            )

        # ----------------------------
        # Expense Status
        # ----------------------------

        if expense.status != "Pending":

            raise serializers.ValidationError(
                {
                    "expense":
                    "Only pending expenses can be claimed."
                }
            )

        # ----------------------------
        # Active Expense
        # ----------------------------

        if not expense.is_active:

            raise serializers.ValidationError(
                {
                    "expense":
                    "Deleted expense cannot be claimed."
                }
            )

        # ----------------------------
        # Duplicate Claim
        # ----------------------------

        if (
            self.instance is None
            and Claim.objects.filter(
                expense=expense,
                is_active=True
            ).exists()
        ):

            raise serializers.ValidationError(
                {
                    "expense":
                    "Claim already exists for this expense."
                }
            )

        # ----------------------------
        # Employee Restriction
        # ----------------------------

        role = user.role.role_name

        if role == "Employee":

            if expense.user != user:

                raise serializers.ValidationError(
                    {
                        "expense":
                        "Employees can claim only their own expenses."
                    }
                )

        # ----------------------------
        # Department Validation
        # ----------------------------

        department = attrs.get("department")

        if department is None:
            raise serializers.ValidationError(
        {
            "department": "Department is required."
        }
    )

        if expense.department != department:
            raise serializers.ValidationError(
        {
            "department":
            "Department must match the expense department."
        }
    )


        # ----------------------------
        # Claim Amount
        # ----------------------------

        claim_amount = attrs.get("claim_amount")

        if claim_amount is None:
            raise serializers.ValidationError(
        {
            "claim_amount": "Claim amount is required."
        }
    )

        if claim_amount > expense.amount:
            raise serializers.ValidationError(
        {
            "claim_amount":
            "Claim amount cannot exceed expense amount."
        })

        return attrs
