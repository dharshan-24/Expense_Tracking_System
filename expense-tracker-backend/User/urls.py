from django.urls import path

from .views import (
    UserAPIView,
    UserDetailAPIView,
)

urlpatterns = [

    # List & Create

    path(
        "users/<str:organization_id>/",
        UserAPIView.as_view(),
        name="user_list_create"
    ),

    # Detail / Update / Delete

    path(
        "users/<str:organization_id>/<str:user_id>/",
        UserDetailAPIView.as_view(),
        name="user_detail"
    ),
]