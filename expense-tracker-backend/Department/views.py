from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from myapp.models import Department
from .serializers import DepartmentSerializer
from rest_framework.permissions import IsAuthenticated
from Expanses.authentication import CustomJWTAuthentication


class DepartmentAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ALL DEPARTMENTS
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

        departments = Department.objects.select_related(
            "department_head"
        ).filter(
            organization=request.user.organization,
            is_active=True
        ).order_by(
            "department_name"
        )

        serializer = DepartmentSerializer(
            departments,
            many=True
        )

        return Response(
            {
                "status": True,
                "count": departments.count(),
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # CREATE DEPARTMENT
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

        serializer = DepartmentSerializer(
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
                    "Department created successfully.",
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


class DepartmentDetailAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ACTIVE DEPARTMENT
    # ----------------------------------

    def get_object(
        self,
        organization_id,
        department_id
    ):

        try:

            return Department.objects.select_related(
                "department_head"
            ).get(
                organization_id=organization_id,
                department_id=department_id,
                is_active=True
            )

        except Department.DoesNotExist:

            return None

    # ----------------------------------
    # GET ACTIVE / DELETED DEPARTMENT
    # ----------------------------------

    def get_restore_object(
        self,
        organization_id,
        department_id
    ):

        try:

            return Department.objects.select_related(
                "department_head"
            ).get(
                organization_id=organization_id,
                department_id=department_id
            )

        except Department.DoesNotExist:

            return None

    # ----------------------------------
    # GET DEPARTMENT BY ID
    # ----------------------------------

    def get(
        self,
        request,
        organization_id,
        department_id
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

        department = self.get_restore_object(
            organization_id,
            department_id
        )

        if not department:

            return Response(
                {
                    "status": False,
                    "message": "Department not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = DepartmentSerializer(
            department
        )

        return Response(
            {
                "status": True,
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # UPDATE DEPARTMENT
    # ----------------------------------

    def put(
        self,
        request,
        organization_id,
        department_id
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

        department = self.get_restore_object(
            organization_id,
            department_id
        )

        if not department:

            return Response(
                {
                    "status": False,
                    "message": "Department not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = DepartmentSerializer(
            department,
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
                    "Department updated successfully.",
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
    # DELETE / RESTORE DEPARTMENT
    # ----------------------------------

    def delete(
        self,
        request,
        organization_id,
        department_id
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

        department = self.get_restore_object(
            organization_id,
            department_id
        )

        if not department:

            return Response(
                {
                    "status": False,
                    "message": "Department not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Soft Delete

        if department.is_active:

            department.is_active = False

            message = (
                "Department deleted successfully."
            )

        # Restore

        else:

            department.is_active = True

            message = (
                "Department restored successfully."
            )

        department.save()

        return Response(
            {
                "status": True,
                "message": message
            },
            status=status.HTTP_200_OK
        )