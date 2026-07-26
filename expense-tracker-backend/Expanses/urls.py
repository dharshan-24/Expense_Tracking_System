from django.urls import path

from .views import (
    ExpenseAPIView,
    ExpenseDetailAPIView,
    LoginAPIView,
    RefreshTokenAPIView,
    TestJWTAPIView,
)

urlpatterns = [

    # Expense

    path(
        "expenses/<str:organization_id>/",
        ExpenseAPIView.as_view(),
        name="expense_list_create"
    ),

    path(
        "expenses/<str:organization_id>/<str:expense_id>/",
        ExpenseDetailAPIView.as_view(),
        name="expense_detail"
    ),
    
    
    # Authentication

    path(
        "login/",
        LoginAPIView.as_view(),
        name="login"
    ),

    path(
        "token/refresh/",
        RefreshTokenAPIView.as_view(),
        name="token_refresh"
    ),

    path(
        "test-jwt/",
        TestJWTAPIView.as_view(),
        name="test_jwt"
    ),

]