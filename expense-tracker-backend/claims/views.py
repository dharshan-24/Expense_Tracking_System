from urllib import request
from django.db.models import Q
from rest_framework.views import APIView
from rest_framework import status
from Expanses.permissions import RolePermissions
from Expanses.pagination import ExpensePagination
from myapp.models import Claim
from .serializers import ClaimSerializer
from django.utils import timezone
from rest_framework.response import Response
from django.utils import timezone
from rest_framework.permissions import IsAuthenticated
from Expanses.authentication import CustomJWTAuthentication


class ClaimAPIView(APIView):


    authentication_classes = [CustomJWTAuthentication]
    permission_classes = [IsAuthenticated]

    # ----------------------------------
    # CREATE CLAIM
    # ----------------------------------
    def post(
        self,
        request,
        organization_id
    ):

        return Response(
            {
                "status": False,
                "message":
                "Claims are created automatically when an expense is created."
            },
            status=status.HTTP_405_METHOD_NOT_ALLOWED
        )

    # ----------------------------------
    # LIST CLAIMS
    # ----------------------------------

    def get(
        self,
        request,
        organization_id
    ):

        # -----------------------------
        # Validate Organization
        # -----------------------------

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message":
                    "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        role = request.user.role.role_name

        # -----------------------------
        # Role Based Data Access
        # -----------------------------

        if role == RolePermissions.SUPER_ADMIN:

            # Super Admin can view all claims

            claims = Claim.objects.select_related(

                "organization",
                "expense",
                "department",
                "user"

            ).filter(

                organization_id=organization_id,
                is_active=True

            )

        elif role == RolePermissions.ADMIN:

            # Admin can view Admin, Manager and Employee claims

            claims = Claim.objects.select_related(

                "organization",
                "expense",
                "department",
                "user"

            ).filter(

                organization_id=organization_id,
                is_active=True,
                user__role__role_name__in=[
                    RolePermissions.ADMIN,
                    RolePermissions.MANAGER,
                    RolePermissions.EMPLOYEE,
                ]

            )

        elif role == RolePermissions.MANAGER:

            # Manager can view only Employee claims
            # from their own department and assigned departments

            accessible_departments = (
                request.user.department_access.all()
            )

            claims = Claim.objects.select_related(
                "organization",
                "expense",
                "department",
                "user"
            ).filter(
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

            # Employee can view only their own claims

            claims = Claim.objects.select_related(

                "organization",
                "expense",
                "department",
                "user"

            ).filter(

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

        # -----------------------------
        # Search
        # -----------------------------

        search_query = request.GET.get(
            "search"
        )

        if search_query:

            claims = claims.filter(

                Q(claim_number__icontains=search_query)

                |

                Q(expense__expense_number__icontains=search_query)

                |

                Q(expense__expense_title__icontains=search_query)

                |

                Q(claim_reason__icontains=search_query)

                |

                Q(user__employee_name__icontains=search_query)

            )

        # -----------------------------
        # Department Filter
        # -----------------------------

        department = request.GET.get(
            "department"
        )

        if department:

            claims = claims.filter(

                department__department_id=department

            )

        # -----------------------------
        # Status Filter
        # -----------------------------

        status_filter = request.GET.get(
            "status"
        )

        if status_filter:

            claims = claims.filter(

                status=status_filter

            )

        # -----------------------------
        # Approval Stage Filter
        # -----------------------------

        approval_stage = request.GET.get(
            "approval_stage"
        )

        if approval_stage:

            claims = claims.filter(

                approval_stage=approval_stage

            )

        # -----------------------------
        # Claim Date Filter
        # -----------------------------

        start_date = request.GET.get(
            "start_date"
        )

        end_date = request.GET.get(
            "end_date"
        )

        if start_date and end_date:

            claims = claims.filter(

                claim_date__range=[
                    start_date,
                    end_date
                ]

            )

        # -----------------------------
        # Ordering
        # -----------------------------

        ordering = request.GET.get(
            "ordering"
        )

        allowed_ordering = [

            "created_at",

            "-created_at",

            "claim_date",

            "-claim_date",

            "claim_amount",

            "-claim_amount"

        ]

        if ordering in allowed_ordering:

            claims = claims.order_by(
                ordering
            )

        else:

            claims = claims.order_by(
                "-created_at"
            )

        # -----------------------------
        # Pagination
        # -----------------------------

        paginator = ExpensePagination()

        page = paginator.paginate_queryset(

            claims,

            request

        )

        serializer = ClaimSerializer(

            page,

            many=True

        )

        return paginator.get_paginated_response(

            serializer.data

        )


class ClaimRestoreAPIView(APIView):

    authentication_classes = [CustomJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def patch(self, request, organization_id, claim_id):

        try:

            obj = Claim.objects.get(
                organization=request.user.organization,
                claim_id=claim_id
            )

        except Claim.DoesNotExist:

            return Response(
                {
                    "status": False,
                    "message": "Claim not found"
                },
                status=404
            )

        obj.is_active = True
        obj.save()

        return Response(
            {
                "status": True,
                "message": "Claim restored successfully"
            }
        )
    



class ClaimDetailAPIView(APIView):

    authentication_classes = [CustomJWTAuthentication]
    permission_classes = [IsAuthenticated]

    # ----------------------------------
    # Get Claim Object
    # ----------------------------------

    def get_object(
        self,
        organization_id,
        claim_id
    ):

        try:

            return Claim.objects.select_related(

                "organization",

                "expense",

                "department",

                "user",

                "created_by",

                "updated_by",

                "manager_approved_by",

                "admin_approved_by",

                "super_admin_approved_by"


            ).get(

                organization_id=organization_id,

                claim_id=claim_id,

                is_active=True

            )

        except Claim.DoesNotExist:

            return None

    # ----------------------------------
    # Get Restore Object
    # ----------------------------------

    def get_restore_object(
        self,
        organization_id,
        claim_id
    ):

        try:

            return Claim.objects.get(

                organization_id=organization_id,

                claim_id=claim_id

            )

        except Claim.DoesNotExist:

            return None

    # ----------------------------------
    # GET SINGLE CLAIM
    # ----------------------------------

    def get(
        self,
        request,
        organization_id,
        claim_id
    ):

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

        claim_obj = self.get_object(
            organization_id,
            claim_id
        )

        if not claim_obj:

            return Response(
                {
                    "status": False,
                    "message": "Claim not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        role = request.user.role.role_name

        if role == RolePermissions.EMPLOYEE:

            if claim_obj.user != request.user:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can view only your own claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        elif role == RolePermissions.MANAGER:

            if claim_obj.department != request.user.department:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can view only your department claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        elif role not in [

            RolePermissions.ADMIN,

            RolePermissions.SUPER_ADMIN

        ]:

            return Response(
                {
                    "status": False,
                    "message":
                    "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = ClaimSerializer(
            claim_obj
        )

        return Response(
            {
                "status": True,
                "message":
                "Claim fetched successfully.",
                "data":
                serializer.data
            }
        )

    # ----------------------------------
    # UPDATE CLAIM
    # ----------------------------------

    def put(
        self,
        request,
        organization_id,
        claim_id
    ):

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message":
                    "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        claim_obj = self.get_object(
            organization_id,
            claim_id=claim_id
        )

        if not claim_obj:

            return Response(
                {
                    "status": False,
                    "message":
                    "Claim not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        role = request.user.role.role_name

        if role == RolePermissions.EMPLOYEE:

            if claim_obj.user != request.user:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can update only your own claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        elif role == RolePermissions.MANAGER:

            if claim_obj.department != request.user.department:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can update only your department claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        elif role not in [

            RolePermissions.ADMIN,

            RolePermissions.SUPER_ADMIN

        ]:

            return Response(
                {
                    "status": False,
                    "message":
                    "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        if claim_obj.status != "Pending":

            return Response(
                {
                    "status": False,
                    "message":
                    "Only pending claims can be updated."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = ClaimSerializer(

            claim_obj,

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
                    "Claim updated successfully.",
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
            status=status.HTTP_400_BAD_REQUEST
        )

    # ----------------------------------
    # DELETE / RESTORE CLAIM
    # ----------------------------------

    def delete(
        self,
        request,
        organization_id,
        claim_id
    ):

        if (
            request.user.organization.organization_id
            != organization_id
        ):

            return Response(
                {
                    "status": False,
                    "message":
                    "Invalid organization."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        claim_obj = self.get_restore_object(
            organization_id,
            claim_id
        )

        if not claim_obj:

            return Response(
                {
                    "status": False,
                    "message":
                    "Claim not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        role = request.user.role.role_name

        if role == RolePermissions.EMPLOYEE:

            if claim_obj.user != request.user:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can delete only your own claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        elif role == RolePermissions.MANAGER:

            if claim_obj.department != request.user.department:

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can delete only your department claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

        elif role not in [

            RolePermissions.ADMIN,

            RolePermissions.SUPER_ADMIN

        ]:

            return Response(
                {
                    "status": False,
                    "message":
                    "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN
            )

        if claim_obj.status != "Pending":

            return Response(
                {
                    "status": False,
                    "message":
                    "Only pending claims can be deleted or restored."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if claim_obj.is_active:

            claim_obj.is_active = False

            message = "Claim deleted successfully."

        else:

            claim_obj.is_active = True

            message = "Claim restored successfully."

        claim_obj.save()

        return Response(
            {
                "status": True,
                "message": message
            }
        )
    

class ClaimApproveAPIView(APIView):

    authentication_classes = [CustomJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def patch(
        self,
        request,
        organization_id,
        claim_id
    ):

        # ----------------------------------
        # Validate Organization
        # ----------------------------------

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

        # ----------------------------------
        # Get Claim
        # ----------------------------------

        try:

            claim_obj = Claim.objects.select_related(
                "expense",
                "user",
                "department"
            ).get(
                organization_id=organization_id,
                claim_id=claim_id,
                is_active=True
            )

        except Claim.DoesNotExist:

            return Response(
                {
                    "status": False,
                    "message": "Claim not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # ----------------------------------
        # Already Completed
        # ----------------------------------

        if claim_obj.status != "Pending":

            return Response(
                {
                    "status": False,
                    "message":
                    "This claim has already been processed."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        role = request.user.role.role_name

        if (
            role == RolePermissions.MANAGER
            and claim_obj.approval_stage == "Manager Pending"
        ):

            # Manager can approve Employee claims only

            if claim_obj.user.role.role_name != RolePermissions.EMPLOYEE:

                return Response(
                    {
                        "status": False,
                        "message":
                        "Managers can approve only employee claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            # Manager can approve only claims
            # from assigned departments

            if (
                claim_obj.department != request.user.department
                and
                not request.user.department_access.filter(
                    department_id=claim_obj.department.department_id
                ).exists()
            ):

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can approve claims only from your assigned departments."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            claim_obj.manager_approved_by = request.user

            claim_obj.manager_approved_at = timezone.now()

            claim_obj.approval_stage = "Admin Pending"

            claim_obj.updated_by = request.user

            claim_obj.save()

            return Response(
                {
                    "status": True,
                    "message": "Manager approved successfully."
                }
            )

                    

            # ----------------------------------
            # Admin  Approval
            # ----------------------------------

        elif (
            role == RolePermissions.ADMIN
            and claim_obj.approval_stage == "Admin Pending"
        ):

            # Admin can approve Employee
            # and Manager claims only

            if claim_obj.user.role.role_name not in [

                RolePermissions.EMPLOYEE,

                RolePermissions.MANAGER

            ]:

                return Response(
                    {
                        "status": False,
                        "message":
                        "Admins can approve only Employee and Manager claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            claim_obj.admin_approved_by = request.user

            claim_obj.admin_approved_at = timezone.now()

            if claim_obj.user.role.role_name == RolePermissions.EMPLOYEE:

                claim_obj.status = "Approved"

                claim_obj.approval_stage = "Completed"

            elif claim_obj.user.role.role_name == RolePermissions.MANAGER:

                claim_obj.status = "Approved"

                claim_obj.approval_stage = "Completed"

            claim_obj.updated_by = request.user

            claim_obj.save()

            expense = claim_obj.expense

            expense.status = "Approved"

            expense.updated_by = request.user

            expense.save()

            return Response(
                {
                    "status": True,
                    "message": "Admin approved successfully."
                }
            )
                    

        # Super Admin Approval

        elif (
            role == RolePermissions.SUPER_ADMIN
            and claim_obj.approval_stage == "Super Admin Pending"
        ):

            # Super Admin can approve
            # Admin claims only

            if claim_obj.user.role.role_name != RolePermissions.ADMIN:

                return Response(
                    {
                        "status": False,
                        "message":
                        "Super Admin can approve only Admin claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            claim_obj.super_admin_approved_by = request.user

            claim_obj.super_admin_approved_at = timezone.now()

            claim_obj.status = "Approved"

            claim_obj.approval_stage = "Completed"

            claim_obj.updated_by = request.user

            claim_obj.save()

            expense = claim_obj.expense

            expense.status = "Approved"

            expense.updated_by = request.user

            expense.save()

            return Response(
                {
                    "status": True,
                    "message":
                    "Super Admin approved successfully."
                }
            )
        # ----------------------------------
        # Invalid Approval
        # ----------------------------------

        return Response(
            {
                "status": False,
                "message":
                "You are not allowed to approve this claim."
            },
            status=status.HTTP_403_FORBIDDEN
        )




class ClaimRejectAPIView(APIView):

    authentication_classes = [CustomJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def patch(
        self,
        request,
        organization_id,
        claim_id
    ):

        # ----------------------------------
        # Validate Organization
        # ----------------------------------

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

        # ----------------------------------
        # Get Claim
        # ----------------------------------

        try:

            claim_obj = Claim.objects.select_related(
                "expense",
                "user",
                "department"
            ).get(
                organization_id=organization_id,
                claim_id=claim_id,
                is_active=True
            )

        except Claim.DoesNotExist:

            return Response(
                {
                    "status": False,
                    "message": "Claim not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # ----------------------------------
        # Already Processed
        # ----------------------------------

        if claim_obj.status != "Pending":

            return Response(
                {
                    "status": False,
                    "message":
                    "This claim has already been processed."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        role = request.user.role.role_name

        remarks = request.data.get(
            "remarks",
            ""
        )

        # ==================================
        # WITH APPROVAL
        # Manager Reject


        role = request.user.role.role_name

        remarks = request.data.get("remarks", "")

# ----------------------------------
# Manager Reject
# ----------------------------------

        if (
            role == RolePermissions.MANAGER
            and claim_obj.approval_stage == "Manager Pending"
        ):

            # Manager can reject Employee claims only

            if claim_obj.user.role.role_name != RolePermissions.EMPLOYEE:

                return Response(
                    {
                        "status": False,
                        "message":
                        "Managers can reject only employee claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            # Manager can reject only claims
            # from assigned departments

            if (
                claim_obj.department != request.user.department
                and
                not request.user.department_access.filter(
                    department_id=claim_obj.department.department_id
                ).exists()
            ):

                return Response(
                    {
                        "status": False,
                        "message":
                        "You can reject claims only from your assigned departments."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            claim_obj.status = "Rejected"
            claim_obj.approval_stage = "Rejected"

            claim_obj.manager_approved_by = request.user
            claim_obj.manager_approved_at = timezone.now()

            claim_obj.updated_by = request.user
            claim_obj.remarks = remarks

            claim_obj.save()

            expense = claim_obj.expense
            expense.status = "Rejected"
            expense.updated_by = request.user
            expense.save()

            return Response(
                {
                    "status": True,
                    "message": "Manager rejected the claim successfully."
                },
                status=status.HTTP_200_OK
            )

# ----------------------------------
# Admin Reject
# ----------------------------------

        elif (
            role == RolePermissions.ADMIN
            and claim_obj.approval_stage == "Admin Pending"
        ):

            # Admin can reject Employee
            # and Manager claims only

            if claim_obj.user.role.role_name not in [

                RolePermissions.EMPLOYEE,
                RolePermissions.MANAGER

            ]:

                return Response(
                    {
                        "status": False,
                        "message":
                        "Admins can reject only Employee and Manager claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            claim_obj.status = "Rejected"
            claim_obj.approval_stage = "Rejected"

            claim_obj.admin_approved_by = request.user
            claim_obj.admin_approved_at = timezone.now()

            claim_obj.updated_by = request.user
            claim_obj.remarks = remarks

            claim_obj.save()

            expense = claim_obj.expense
            expense.status = "Rejected"
            expense.updated_by = request.user
            expense.save()

            return Response(
                        {
                            "status": True,
                            "message": "Admin rejected the claim successfully."
                        },
                        status=status.HTTP_200_OK
                    )


# ----------------------------------
# Super Admin Reject
# ---------------------------------
            
        elif (
            role == RolePermissions.SUPER_ADMIN
            and claim_obj.approval_stage == "Super Admin Pending"
        ):

            # Super Admin can reject
            # Admin claims only

            if claim_obj.user.role.role_name != RolePermissions.ADMIN:

                return Response(
                    {
                        "status": False,
                        "message":
                        "Super Admin can reject only Admin claims."
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            claim_obj.status = "Rejected"
            claim_obj.approval_stage = "Rejected"

            claim_obj.super_admin_approved_by = request.user
            claim_obj.super_admin_approved_at = timezone.now()

            claim_obj.updated_by = request.user
            claim_obj.remarks = remarks

            claim_obj.save()

            expense = claim_obj.expense
            expense.status = "Rejected"
            expense.updated_by = request.user
            expense.save()

            return Response(
                {
                    "status": True,
                    "message":
                    "Super Admin rejected the claim successfully."
                },
                status=status.HTTP_200_OK
            )

# ----------------------------------
# Invalid Reject
# ----------------------------------

        return Response(
    {
        "status": False,
        "message": "You are not allowed to reject this claim."
    },
    status=status.HTTP_403_FORBIDDEN
)   


        