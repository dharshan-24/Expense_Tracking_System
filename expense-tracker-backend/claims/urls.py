
from django.urls import path
from .views import (
    ClaimAPIView,
    ClaimDetailAPIView,
    ClaimApproveAPIView,
    ClaimRejectAPIView,
    ClaimRestoreAPIView,
)

urlpatterns = [

    # ----------------------------------
    # Claim CRUD
    # ----------------------------------

    path(
        "claims/<str:organization_id>/",
        ClaimAPIView.as_view(),
        name="claim_list_create",
    ),

    path(
        "claims/<str:organization_id>/<str:claim_id>/",
        ClaimDetailAPIView.as_view(),
        name="claim_detail",
    ),

    # ----------------------------------
    # Claim Approval
    # ----------------------------------

    path(
        "claims/<str:organization_id>/<str:claim_id>/approve/",
        ClaimApproveAPIView.as_view(),
        name="claim_approve",
    ),

    # ----------------------------------
    # Claim Rejection
    # ----------------------------------

    path(
        "claims/<str:organization_id>/<str:claim_id>/reject/",
        ClaimRejectAPIView.as_view(),
        name="claim_reject",
    ),

    # ----------------------------------
    # Restore Soft Deleted Claim
    # ----------------------------------

    path(
        "claims/<str:organization_id>/<str:claim_id>/restore/",
        ClaimRestoreAPIView.as_view(),
        name="claim_restore",
    ),
]