from django.urls import path
from .views import (
    RoleAPIView,
    RoleDetailAPIView,
)

urlpatterns = [

    # ----------------------------------
    # Role List & Create
    # ----------------------------------

    path(
        "role/<str:organization_id>/",
        RoleAPIView.as_view(),
        name="role_list_create"
    ),

    # ----------------------------------
    # Role Detail / Update / Delete
    # ----------------------------------

    path(
        "role/<str:organization_id>/<str:role_id>/",
        RoleDetailAPIView.as_view(),
        name="role_detail"
    ),

]