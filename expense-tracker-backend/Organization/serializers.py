from rest_framework import serializers
from myapp.models import (
    Organization,
    Role,
    User
)

class OrganizationSerializer(
    serializers.ModelSerializer
):

    confirm_password = serializers.CharField(
        write_only=True,
        required=True
    )

    class Meta:

        model = Organization

        fields = "__all__"

        read_only_fields = (
            "organization_id",
            "created_at",
            "updated_at"
        )

    def validate(
        self,
        data
    ):

        if (
            data.get("password")
            !=
            data.get("confirm_password")
        ):

            raise serializers.ValidationError(
                {
                    "confirm_password":
                    "Password and Confirm Password must match"
                }
            )

        return data

    def create(
        self,
        validated_data
    ):

        validated_data.pop(
            "confirm_password"
        )

        # Create Organization

        organization = Organization.objects.create(
            **validated_data
        )

        # Create Default Roles

        default_roles = [

            {
                "role_name":
                "Super Admin",

                "description":
                "Organization Owner"
            },

            {
                "role_name":
                "Admin",

                "description":
                "Organization Administrator"
            },

            {
                "role_name":
                "Manager",

                "description":
                "Department Manager"
            },

            {
                "role_name":
                "Employee",

                "description":
                "Organization Employee"
            }
        ]

        created_roles = {}

        for role_data in default_roles:

            role, _ = (
                Role.objects.get_or_create(
                    organization=organization,
                    role_name=role_data[
                        "role_name"
                    ],
                    defaults={
                        "description":
                        role_data[
                            "description"
                        ]
                    }
                )
            )

            created_roles[
                role.role_name
            ] = role

        # Create Super Admin User

        User.objects.create(
            organization=organization,

            role=created_roles[
                "Super Admin"
            ],

            employee_name=
            organization.owner_name,

            email=
            organization.email,

            mobile=
            organization.mobile,

            password=
            organization.password
        )

        return organization