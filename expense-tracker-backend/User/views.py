from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from Expanses.authentication import CustomJWTAuthentication

from myapp.models import User

from .serializers import UserSerializer


class UserAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ALL USERS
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

        status_param = request.GET.get("status")

        if status_param == "inactive":
            users = User.objects.filter(
                organization=request.user.organization,
                is_active=False
            ).order_by("created_at")
        elif status_param == "all":
            users = User.objects.filter(
                organization=request.user.organization
            ).order_by("created_at")
        else:
            users = User.objects.filter(
                organization=request.user.organization,
                is_active=True
            ).order_by("created_at")

        serializer = UserSerializer(
            users,
            many=True
        )

        return Response(
            {
                "status": True,
                "count": users.count(),
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # CREATE USER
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

        serializer = UserSerializer(
            data=request.data,
            context={
                "request": request
            }
        )

        if serializer.is_valid():

            serializer.save(
                organization=request.user.organization
            )

            return Response(
                {
                    "status": True,
                    "message":
                    "User created successfully.",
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
        
        
class UserDetailAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ACTIVE USER
    # ----------------------------------

    def get_object(
        self,
        organization_id,
        user_id
    ):

        try:

            return User.objects.get(
                organization_id=organization_id,
                user_id=user_id,
                is_active=True
            )

        except User.DoesNotExist:

            return None

    # ----------------------------------
    # GET ACTIVE / DELETED USER
    # ----------------------------------

    def get_restore_object(
        self,
        organization_id,
        user_id
    ):

        try:

            return User.objects.get(
                organization_id=organization_id,
                user_id=user_id
            )

        except User.DoesNotExist:

            return None

    # ----------------------------------
    # GET USER BY ID
    # ----------------------------------

    def get(
        self,
        request,
        organization_id,
        user_id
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

        user = self.get_restore_object(
            organization_id,
            user_id
        )

        if not user:

            return Response(
                {
                    "status": False,
                    "message": "User not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = UserSerializer(
            user
        )

        return Response(
            {
                "status": True,
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # UPDATE USER
    # ----------------------------------

    def put(
        self,
        request,
        organization_id,
        user_id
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

        user = self.get_restore_object(
            organization_id,
            user_id
        )

        if not user:

            return Response(
                {
                    "status": False,
                    "message": "User not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = UserSerializer(
            user,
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
                    "User updated successfully.",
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
    # DELETE / RESTORE USER
    # ----------------------------------

    def delete(
        self,
        request,
        organization_id,
        user_id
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

        user = self.get_restore_object(
            organization_id,
            user_id
        )

        if not user:

            return Response(
                {
                    "status": False,
                    "message": "User not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Soft Delete

        if user.is_active:

            user.is_active = False

            message = (
                "User deleted successfully."
            )

        # Restore

        else:

            user.is_active = True

            message = (
                "User restored successfully."
            )

        user.save()

        return Response(
            {
                "status": True,
                "message": message
            },
            status=status.HTTP_200_OK
        )