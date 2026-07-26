from django.db.models import Q

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from Expanses.authentication import CustomJWTAuthentication

from myapp.models import Vendor
from .serializers import VendorSerializer


class VendorAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ALL VENDORS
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

        vendors = Vendor.objects.filter(
            organization=request.user.organization,
            is_active=True
        )

        # -----------------------------
        # Search
        # -----------------------------

        search = request.GET.get("search")

        if search:

            vendors = vendors.filter(

                Q(vendor_name__icontains=search)

                |

                Q(contact_person__icontains=search)

                |

                Q(email__icontains=search)

            )

        # -----------------------------
        # Category Filter
        # -----------------------------

        category = request.GET.get("category")

        if category:

            vendors = vendors.filter(
                category=category
            )

        vendors = vendors.order_by(
            "-created_at"
        )

        serializer = VendorSerializer(
            vendors,
            many=True
        )

        return Response(
            {
                "status": True,
                "count": vendors.count(),
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # CREATE VENDOR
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

        serializer = VendorSerializer(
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
                    "Vendor created successfully.",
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
        

class VendorDetailAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ACTIVE VENDOR
    # ----------------------------------

    def get_object(
        self,
        organization_id,
        vendor_id
    ):

        try:

            return Vendor.objects.get(
                organization_id=organization_id,
                vendor_id=vendor_id,
                is_active=True
            )

        except Vendor.DoesNotExist:

            return None

    # ----------------------------------
    # GET ACTIVE / DELETED VENDOR
    # ----------------------------------

    def get_restore_object(
        self,
        organization_id,
        vendor_id
    ):

        try:

            return Vendor.objects.get(
                organization_id=organization_id,
                vendor_id=vendor_id
            )

        except Vendor.DoesNotExist:

            return None

    # ----------------------------------
    # GET VENDOR BY ID
    # ----------------------------------

    def get(
        self,
        request,
        organization_id,
        vendor_id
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

        vendor = self.get_restore_object(
            organization_id,
            vendor_id
        )

        if not vendor:

            return Response(
                {
                    "status": False,
                    "message": "Vendor not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = VendorSerializer(
            vendor
        )

        return Response(
            {
                "status": True,
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # UPDATE VENDOR
    # ----------------------------------

    def put(
        self,
        request,
        organization_id,
        vendor_id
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

        vendor = self.get_restore_object(
            organization_id,
            vendor_id
        )

        if not vendor:

            return Response(
                {
                    "status": False,
                    "message": "Vendor not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = VendorSerializer(
            vendor,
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
                    "Vendor updated successfully.",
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
    # DELETE / RESTORE VENDOR
    # ----------------------------------

    def delete(
        self,
        request,
        organization_id,
        vendor_id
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

        vendor = self.get_restore_object(
            organization_id,
            vendor_id
        )

        if not vendor:

            return Response(
                {
                    "status": False,
                    "message": "Vendor not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Soft Delete

        if vendor.is_active:

            vendor.is_active = False

            message = (
                "Vendor deleted successfully."
            )

        # Restore

        else:

            vendor.is_active = True

            message = (
                "Vendor restored successfully."
            )

        vendor.save()

        return Response(
            {
                "status": True,
                "message": message
            },
            status=status.HTTP_200_OK
        )