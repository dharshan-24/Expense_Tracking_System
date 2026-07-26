from django.urls import path
from .views import (
    DepartmentAPIView,
    DepartmentDetailAPIView
)

urlpatterns = [

    path(
        "departments/<str:organization_id>/",
        DepartmentAPIView.as_view()
    ),

    path(
        "departments/<str:organization_id>/<str:department_id>/",
        DepartmentDetailAPIView.as_view()
    ),
]

