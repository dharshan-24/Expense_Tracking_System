from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from myapp.models import Role

from .serializers import RoleSerializer

from Expanses.authentication import CustomJWTAuthentication
from Expanses.permissions import RolePermissions

class RoleAPIView(APIView):

    authentication_classes = [CustomJWTAuthentication]

    permission_classes = [IsAuthenticated]

    # ----------------------------------
    # GET ALL ROLES
    # ----------------------------------

    def get(
        self,
        request,
        organization_id
    ):

        # Validate Organization

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message": "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        roles = Role.objects.filter(
            organization_id=organization_id,
            is_active=True
        ).order_by(
            "role_name"
        )

        serializer = RoleSerializer(
            roles,
            many=True
        )

        return Response(
            {
                "status": True,
                "message": "Roles fetched successfully.",
                "count": roles.count(),
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # CREATE ROLE
    # ----------------------------------

    def post(
        self,
        request,
        organization_id
    ):

        # Validate Organization

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message": "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        # Only Admin / Super Admin

        if not RolePermissions.has_role(
            request.user,
            [
                RolePermissions.SUPER_ADMIN,
                RolePermissions.ADMIN
            ]
        ):

            return Response(
                {
                    "status": False,
                    "message":
                    "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = RoleSerializer(
            data=request.data,
            context={
                "request": request
            }
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "status": True,
                    "message":
                    "Role created successfully.",
                    "data":
                    serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            {
                "status": False,
                "errors":
                serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )
        

class RoleDetailAPIView(APIView):

    authentication_classes = [CustomJWTAuthentication]

    permission_classes = [IsAuthenticated]

    DEFAULT_ROLES = [

        "Super Admin",

        "Admin",

        "Manager",

        "Employee",
    ]
    
    def get_object(
        self,
        organization_id,
        role_id
    ):

        try:

            return Role.objects.get(
                organization_id=organization_id,
                role_id=role_id,
                is_active=True
            )

        except Role.DoesNotExist:

            return None
        
    def get_restore_object(
        self,
        organization_id,
        role_id
    ):

        try:

            return Role.objects.get(
                organization_id=organization_id,
                role_id=role_id
            )

        except Role.DoesNotExist:

            return None
        
    
    def get(
        self,
        request,
        organization_id,
        role_id
    ):

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message":
                    "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        role = self.get_object(
            organization_id,
            role_id
        )

        if not role:

            return Response(
                {
                    "status": False,
                    "message":
                    "Role not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = RoleSerializer(
            role
        )

        return Response(
            {
                "status": True,
                "data":
                serializer.data
            },
            status=status.HTTP_200_OK
        )
        
    
        # ----------------------------------
    # UPDATE ROLE
    # ----------------------------------

    def put(
        self,
        request,
        organization_id,
        role_id
    ):

        # Validate Organization

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message": "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        # Only Admin / Super Admin

        if not RolePermissions.has_role(
            request.user,
            [
                RolePermissions.SUPER_ADMIN,
                RolePermissions.ADMIN
            ]
        ):

            return Response(
                {
                    "status": False,
                    "message": "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        role = self.get_object(
            organization_id,
            role_id
        )

        if not role:

            return Response(
                {
                    "status": False,
                    "message": "Role not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Prevent changing default role names

        if (
            role.role_name in self.DEFAULT_ROLES
            and "role_name" in request.data
            and request.data["role_name"] != role.role_name
        ):

            return Response(
                {
                    "status": False,
                    "message":
                    "Default role names cannot be modified."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = RoleSerializer(
            role,
            data=request.data,
            partial=True,
            context={
                "request": request
            }
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "status": True,
                    "message":
                    "Role updated successfully.",
                    "data":
                    serializer.data
                },
                status=status.HTTP_200_OK
            )

        return Response(
            {
                "status": False,
                "errors":
                serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )
        
        # ----------------------------------
    # DELETE / RESTORE ROLE
    # ----------------------------------

    def delete(
        self,
        request,
        organization_id,
        role_id
    ):

        # Validate Organization

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message": "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        # Only Admin / Super Admin

        if not RolePermissions.has_role(
            request.user,
            [
                RolePermissions.SUPER_ADMIN,
                RolePermissions.ADMIN
            ]
        ):

            return Response(
                {
                    "status": False,
                    "message": "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        role = self.get_restore_object(
            organization_id,
            role_id
        )

        if not role:

            return Response(
                {
                    "status": False,
                    "message": "Role not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Prevent deleting default roles

        if role.role_name in self.DEFAULT_ROLES:

            return Response(
                {
                    "status": False,
                    "message":
                    "Default roles cannot be deleted."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Soft Delete

        if role.is_active:

            role.is_active = False

            message = "Role deleted successfully."

        # Restore

        else:

            role.is_active = True

            message = "Role restored successfully."

        role.save()

        return Response(
            {
                "status": True,
                "message": message
            },
            status=status.HTTP_200_OK
        )