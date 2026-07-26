from django.urls import path
from .views import (OrganizationAPIView,OrganizationDetailAPIView,)

urlpatterns = [

    # Create Organization
    # Get All Organizations
    path(
        "organizations/",
        OrganizationAPIView.as_view(),
        name="organization_list_create"
    ),

    # Get By ID
    # Update
    # Delete / Restore
    path(
        "organizations/<str:organization_id>/",
        OrganizationDetailAPIView.as_view(),
        name="organization_detail"
    ),

]