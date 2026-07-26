from re import search
from django.db.models import Q
from .pagination import ExpensePagination
from rest_framework.permissions import AllowAny
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .permissions import RolePermissions
from myapp.models import Expense,User
from .serializers import ExpenseSerializer,LoginSerializer
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework.permissions import IsAuthenticated
from .authentication import CustomJWTAuthentication


class ExpenseAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # CREATE EXPENSE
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

        serializer = ExpenseSerializer(
            data=request.data,
            context={
                "request": request
            }
        )

        if serializer.is_valid():

            serializer.save(
                organization=request.user.organization
            )

            return Response(
                {
                    "status": True,
                    "message": "Expense created successfully.",
                    "data": serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            {
                "status": False,
                "errors": serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # ----------------------------------
    # GET ALL EXPENSES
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

        role = request.user.role.role_name

# ----------------------------------
# Role Based Access
# ----------------------------------

        if role == RolePermissions.SUPER_ADMIN:

            # Super Admin can view all expenses
            expenses = Expense.objects.filter(
                organization_id=organization_id,
                is_active=True
            )

        elif role == RolePermissions.ADMIN:

            # Admin can view Admin, Manager and Employee expenses
            expenses = Expense.objects.filter(
                organization_id=organization_id,
                is_active=True,
                user__role__role_name__in=[
                    RolePermissions.ADMIN,
                    RolePermissions.MANAGER,
                    RolePermissions.EMPLOYEE,
                ]
            )

        elif role == RolePermissions.MANAGER:

            # Manager can view Employee expenses
            # from their own department and assigned departments

            accessible_departments = (
                request.user.department_access.all()
            )

            expenses = Expense.objects.filter(
                Q(
                    organization_id=organization_id,
                    is_active=True,
                    user__role__role_name=RolePermissions.EMPLOYEE,
                    department=request.user.department
                )
                |
                Q(
                    organization_id=organization_id,
                    is_active=True,
                    user__role__role_name=RolePermissions.EMPLOYEE,
                    department__in=accessible_departments
                )
                |
                Q(
                    organization_id=organization_id,
                    is_active=True,
                    user=request.user
                )
            ).distinct()

        elif role == RolePermissions.EMPLOYEE:

            # Employee can view only their own expenses
            expenses = Expense.objects.filter(
                organization_id=organization_id,
                user=request.user,
                is_active=True
            )

        else:

            return Response(
                {
                    "status": False,
                    "message": "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
    )
        # ----------------------------------
        # Search
        # ----------------------------------

        search = request.GET.get(
            "search"
        )

        if search:

            expenses = expenses.filter(

                Q(expense_number__icontains=search)

                |

                Q(expense_title__icontains=search)

                |

                Q(description__icontains=search)

                |

                Q(user__employee_name__icontains=search)

                |

                Q(vendor__vendor_name__icontains=search)

                |

                Q(department__department_name__icontains=search)

            )

        # ----------------------------------
        # Department Filter
        # ----------------------------------

        department = request.GET.get(
            "department"
        )

        if department:

            expenses = expenses.filter(
                department__department_id=department
            )

        # ----------------------------------
        # Vendor Filter
        # ----------------------------------

        vendor = request.GET.get(
            "vendor"
        )

        if vendor:

            expenses = expenses.filter(
                vendor_id=vendor
            )

        # ----------------------------------
        # Status Filter
        # ----------------------------------

        expense_status = request.GET.get(
            "status"
        )

        if expense_status:

            expenses = expenses.filter(
                status=expense_status
            )

        # ----------------------------------
        # Expense Type Filter
        # ----------------------------------

        expense_type = request.GET.get(
            "expense_type"
        )

        if expense_type:

            expenses = expenses.filter(
                expense_type=expense_type
            )

        # ----------------------------------
        # Date Range Filter
        # ----------------------------------

        start_date = request.GET.get(
            "start_date"
        )

        end_date = request.GET.get(
            "end_date"
        )

        if start_date and end_date:

            expenses = expenses.filter(
                expense_date__range=[
                    start_date,
                    end_date
                ]
            )

        # ----------------------------------
        # Ordering
        # ----------------------------------

        ordering = request.GET.get(
            "ordering"
        )

        if ordering:

            expenses = expenses.order_by(
                ordering
            )

        else:

            expenses = expenses.order_by(
                "-created_at"
            )

        # ----------------------------------
        # Pagination
        # ----------------------------------

        paginator = ExpensePagination()

        page = paginator.paginate_queryset(
            expenses,
            request
        )

        serializer = ExpenseSerializer(
            page,
            many=True
        )

        return paginator.get_paginated_response(
            serializer.data
        )
        
        
class ExpenseDetailAPIView(APIView):

    authentication_classes = [
        CustomJWTAuthentication
    ]

    permission_classes = [
        IsAuthenticated
    ]

    # ----------------------------------
    # GET ACTIVE EXPENSE
    # ----------------------------------

    def get_object(
        self,
        organization_id,
        expense_id
    ):

        try:

            return Expense.objects.select_related(
                "organization",
                "department",
                "vendor",
                "user",
                "created_by",
                "updated_by"
            ).get(
                organization_id=organization_id,
                expense_id=expense_id,
                is_active=True
            )

        except Expense.DoesNotExist:

            return None

    # ----------------------------------
    # GET ACTIVE / DELETED EXPENSE
    # ----------------------------------

    def get_restore_object(
        self,
        organization_id,
        expense_id
    ):

        try:

            return Expense.objects.get(
                organization_id=organization_id,
                expense_id=expense_id
            )

        except Expense.DoesNotExist:

            return None

    # ----------------------------------
    # GET EXPENSE BY ID
    # ----------------------------------

    def get(
        self,
        request,
        organization_id,
        expense_id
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

        expense = self.get_object(
            organization_id,
            expense_id
        )

        if not expense:

            return Response(
                {
                    "status": False,
                    "message": "Expense not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        role = request.user.role.role_name

        # Employee

        if role == RolePermissions.EMPLOYEE:

            if expense.user != request.user:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can view only your own expenses."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        # Manager

        elif role == RolePermissions.MANAGER:

             # Manager can view only Employee expenses

            if expense.user.role.role_name != RolePermissions.EMPLOYEE:

                return Response(
                    {
                        "status": False,
                        "message":
                       "You can access only expenses from your assigned departments."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            if (
                expense.department != request.user.department
                and
                not request.user.department_access.filter(
                    department_id=expense.department.department_id
                ).exists()
            ):

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can view only your department expenses."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        # Admin / Super Admin

        elif role == RolePermissions.ADMIN:

                if expense.user.role.role_name not in [

                    RolePermissions.ADMIN,

                    RolePermissions.MANAGER,

                    RolePermissions.EMPLOYEE

                ]:

                    return Response(
                        {
                            "status": False,
                            "message":
                            "You are not allowed to view this expense."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )

        elif role == RolePermissions.SUPER_ADMIN:

                if expense.user.role.role_name != RolePermissions.ADMIN:

                    return Response(
                        {
                            "status": False,
                            "message":
                            "You can view only Admin expenses."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )

        else:

             return Response(
                    {
                       "status": False,
                      "message": "Permission denied."
                 },
                status=status.HTTP_403_FORBIDDEN
                )
        serializer = ExpenseSerializer(
            expense
        )

        return Response(
            {
                "status": True,
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )

    # ----------------------------------
    # UPDATE EXPENSE
    # ----------------------------------

    def put(
        self,
        request,
        organization_id,
        expense_id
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

        expense = self.get_object(
            organization_id,
            expense_id
        )

        if not expense:

            return Response(
                {
                    "status": False,
                    "message":
                    "Expense not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        role = request.user.role.role_name

        # Permission check: owner can always update their own pending expenses
        if expense.user != request.user:
            if role == RolePermissions.EMPLOYEE:
                return Response(
                    {
                        "status": False,
                        "message": "You can update only your own expenses."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )
            elif role == RolePermissions.MANAGER:
                if expense.user.role.role_name != RolePermissions.EMPLOYEE:
                    return Response(
                        {
                            "status": False,
                            "message": "You can update only employee expenses."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )
                if (
                    expense.department != request.user.department
                    and
                    not request.user.department_access.filter(
                        department_id=expense.department.department_id
                    ).exists()
                ):
                    return Response(
                        {
                            "status": False,
                            "message": "You can update expenses only from your assigned departments."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )
            elif role == RolePermissions.ADMIN:
                if expense.user.role.role_name not in [
                    RolePermissions.ADMIN,
                    RolePermissions.MANAGER,
                    RolePermissions.EMPLOYEE
                ]:
                    return Response(
                        {
                            "status": False,
                            "message": "You are not allowed to update this expense."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )
            elif role == RolePermissions.SUPER_ADMIN:
                # Super Admin can update any expense in the organization
                pass

        # Business Validation

        if expense.status != "Pending":

            return Response(
                {
                    "status": False,
                    "message":
                    "Only pending expenses can be updated."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = ExpenseSerializer(
            expense,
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
                    "Expense updated successfully.",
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
    # DELETE / RESTORE EXPENSE
    # ----------------------------------

    def delete(
        self,
        request,
        organization_id,
        expense_id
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

        expense = self.get_restore_object(
            organization_id,
            expense_id
        )

        if not expense:

            return Response(
                {
                    "status": False,
                    "message":
                    "Expense not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        role = request.user.role.role_name

        # Permission check: owner can always delete their own pending expenses
        if expense.user != request.user:
            if role == RolePermissions.EMPLOYEE:
                return Response(
                    {
                        "status": False,
                        "message": "You can delete only your own expenses."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )
            elif role == RolePermissions.MANAGER:
                if expense.user.role.role_name != RolePermissions.EMPLOYEE:
                    return Response(
                        {
                            "status": False,
                            "message": "You can delete only employee expenses."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )
                if (
                    expense.department != request.user.department
                    and
                    not request.user.department_access.filter(
                        department_id=expense.department.department_id
                    ).exists()
                ):
                    return Response(
                        {
                            "status": False,
                            "message": "You can access only expenses from your assigned departments."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )
            elif role == RolePermissions.ADMIN:
                if expense.user.role.role_name not in [
                    RolePermissions.ADMIN,
                    RolePermissions.MANAGER,
                    RolePermissions.EMPLOYEE
                ]:
                    return Response(
                        {
                            "status": False,
                            "message": "You are not allowed to delete this expense."
                        },
                        status=status.HTTP_403_FORBIDDEN
                    )
            elif role == RolePermissions.SUPER_ADMIN:
                # Super Admin can delete any expense in the organization
                pass

        # Only Pending expenses can be deleted/restored

        if expense.status != "Pending":

            return Response(
                {
                    "status": False,
                    "message":
                    "Approved or Rejected expenses cannot be deleted or restored."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if expense.is_active:

            expense.is_active = False

            message = (
                "Expense deleted successfully."
            )

        else:

            expense.is_active = True

            message = (
                "Expense restored successfully."
            )

        expense.save()

        return Response(
            {
                "status": True,
                "message": message
            },
            status=status.HTTP_200_OK
        )
        

class LoginAPIView(APIView):

    permission_classes = [AllowAny]

    authentication_classes = []

    def post(self, request):

        email = request.data.get("email")

        password = request.data.get("password")

        if not email:

            return Response(
                {
                    "status": False,
                    "message": "Email is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if not password:

            return Response(
                {
                    "status": False,
                    "message": "Password is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        users = User.objects.select_related(
            "organization",
            "role",
            "department"
        ).filter(
            email=email.lower(),
            is_active=True
        )

        if not users.exists():

            return Response(
                {
                    "status": False,
                    "message": "Invalid Email"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        matched_users = []

        for user in users:

            if user.password == password:
                matched_users.append(user)

        if len(matched_users) == 0:

            return Response(
                {
                    "status": False,
                    "message": "Invalid Password"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(matched_users) > 1:

            return Response(
                {
                    "status": False,
                    "message": (
                        "Multiple organizations found with the same "
                        "email and password. Please contact administrator "
                        "or login using organization."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        user = matched_users[0]

        refresh = RefreshToken()

        refresh["user_id"] = user.user_id
        refresh["organization_id"] = (
            user.organization.organization_id
        )
        refresh["email"] = user.email
        refresh["role"] = (
            user.role.role_name
            if user.role
            else None
        )

        return Response(
            {
                "status": True,

                "message": "Login Successful",

                "user_id": user.user_id,

                "user_name": user.employee_name,

                "email": user.email,

                "organization_id":
                    user.organization.organization_id,

                "organization_name":
                    user.organization.organization_name,

                "role":
                    user.role.role_name
                    if user.role
                    else None,

                "department":
                    user.department.department_name
                    if user.department
                    else None,

                "refresh": str(refresh),

                "access": str(refresh.access_token)
            },
            status=status.HTTP_200_OK
        )
        
        
class RefreshTokenAPIView(APIView):

    permission_classes = []
    authentication_classes = []

    def post(self, request):

        refresh_token = request.data.get("refresh")

        if not refresh_token:

            return Response(
                {
                    "status": False,
                    "message": "Refresh token is required."
                },
                status=400
            )

        try:

            refresh = RefreshToken(refresh_token)

            return Response(
                {
                    "status": True,
                    "access": str(refresh.access_token)
                }
            )

        except TokenError:

            return Response(
                {
                    "status": False,
                    "message": "Invalid or expired refresh token."
                },
                status=401
            )
        
class TestJWTAPIView(APIView):

    def get(self, request):

        if not RolePermissions.has_role(
            request.user,
            [
            RolePermissions.SUPER_ADMIN,
            RolePermissions.ADMIN
            ]
        ):
            return Response(
                {
                    "status": False,
                    "message":
                    "Permission denied"
                },
                status=403
            )

        return Response(
            {
                "status": True,
                "user_id":
                request.user.user_id,

                "role":
                request.user.role.role_name
            }
        )
