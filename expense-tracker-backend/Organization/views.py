from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from myapp.models import Organization
from .serializers import OrganizationSerializer


class OrganizationAPIView(APIView):

    def post(self, request):

        serializer = OrganizationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            organization = serializer.save()

            return Response(
                {
                    "status": True,
                    "message":
                    "Organization created successfully",
                    "data":
                    OrganizationSerializer(
                        organization
                    ).data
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

    def get(self, request):

        organizations = Organization.objects.filter(
            is_active=True
        ).order_by(
            "-created_at"
        )

        serializer = OrganizationSerializer(
            organizations,
            many=True
        )

        return Response(
            {
                "status": True,
                "count": organizations.count(),
                "data": serializer.data
            }
        )


class OrganizationDetailAPIView(APIView):

    def get_object(
        self,
        organization_id
    ):

        try:

            return Organization.objects.get(
                organization_id=organization_id
            )

        except Organization.DoesNotExist:

            return None

    def get(
        self,
        request,
        organization_id
    ):

        organization = self.get_object(
            organization_id
        )

        if not organization:

            return Response(
                {
                    "status": False,
                    "message":
                    "Organization not found"
                },
                status=404
            )

        if not organization.is_active:

            return Response(
                {
                    "status": False,
                    "message":
                    "Organization is deleted. Please restore first."
                },
                status=400
            )

        serializer = OrganizationSerializer(
            organization
        )

        return Response(
            {
                "status": True,
                "data":
                serializer.data
            }
        )

    def put(
        self,
        request,
        organization_id
    ):

        organization = self.get_object(
            organization_id
        )

        if not organization:

            return Response(
                {
                    "status": False,
                    "message":
                    "Organization not found"
                },
                status=404
            )

        if not organization.is_active:

            return Response(
                {
                    "status": False,
                    "message":
                    "Organization is deleted. Please restore first."
                },
                status=400
            )

        serializer = OrganizationSerializer(
            organization,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                {
                    "status": True,
                    "message":
                    "Organization updated successfully",
                    "data":
                    serializer.data
                }
            )

        return Response(
            {
                "status": False,
                "errors":
                serializer.errors
            },
            status=400
        )

    def delete(
        self,
        request,
        organization_id
    ):

        organization = self.get_object(
            organization_id
        )

        if not organization:

            return Response(
                {
                    "status": False,
                    "message":
                    "Organization not found"
                },
                status=404
            )

        if organization.is_active:

            organization.is_active = False

            message = (
                "Organization deleted successfully"
            )

        else:

            organization.is_active = True

            message = (
                "Organization restored successfully"
            )

        organization.save()

        return Response(
            {
                "status": True,
                "message": message
            }
        )