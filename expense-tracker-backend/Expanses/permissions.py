class RolePermissions:

    SUPER_ADMIN = "Super Admin"

    ADMIN = "Admin"

    MANAGER = "Manager"

    EMPLOYEE = "Employee"

    @staticmethod
    def has_role(user, allowed_roles):

        return (
            user.role
            and user.role.role_name in allowed_roles
        )