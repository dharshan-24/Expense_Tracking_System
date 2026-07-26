from django.urls import path

from .views import (
    VendorAPIView,
    VendorDetailAPIView,
)

urlpatterns = [

    # Vendor List & Create
    path(
        "vendors/<str:organization_id>/",
        VendorAPIView.as_view(),
        name="vendor_list_create"
    ),

    # Vendor Detail / Update / Delete / Restore
    path(
        "vendors/<str:organization_id>/<str:vendor_id>/",
        VendorDetailAPIView.as_view(),
        name="vendor_detail"
    ),
]