from django.db import models
import uuid
from django.utils import timezone

class Role(models.Model):
    role_id = models.CharField(max_length=20, primary_key=True,editable=False)
    role_name = models.CharField(max_length=50)
    description = models.TextField(blank=True, null=True)
    organization = models.ForeignKey(
        "Organization",
        to_field="organization_id",
        db_column="organization_id",
        on_delete=models.CASCADE,
        related_name="roles"
    )

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


    def save(self, *args, **kwargs):

        if not self.role_id:

            last_role = Role.objects.order_by(
                "-role_id"
            ).first()

            if last_role:

                last_number = int(
                    last_role.role_id.replace(
                        "ROL",
                        ""
                    )
                )

                self.role_id = (
                    f"ROL{last_number + 1:03d}"
                )

            else:

                self.role_id = "ROL001"

        super().save(*args, **kwargs)

    class Meta:
        db_table = "roles"
        
        unique_together = (
        "organization",
        "role_name"
        )
        
        indexes = [
            models.Index(fields=["role_name"]),
            models.Index(fields=["is_active"]),
        ]
        
class Department(models.Model):
    department_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )
    department_name = models.CharField(
        max_length=100
    )

    description = models.TextField(
        blank=True,
        null=True
    )
    
    organization = models.ForeignKey(
        "Organization",
        to_field="organization_id",
        db_column="organization_id",
        on_delete=models.CASCADE,
        related_name="departments"
    )
    
    department_head = models.ForeignKey(
        "User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="headed_departments",
        limit_choices_to={
            "role__role_name": "Manager"
        }
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def save(self, *args, **kwargs):

        if not self.department_id:

            last_department = Department.objects.order_by(
                "-department_id"
            ).first()

            if last_department:

                last_number = int(
                    last_department.department_id.replace(
                        "D",
                        ""
                    )
                )

                self.department_id = (
                    f"D{last_number + 1:03d}"
                )

            else:

                self.department_id = "D001"

        super().save(*args, **kwargs)

    class Meta:
        db_table = "departments"
        
        unique_together = (
        "organization",
        "department_name"
    )
        
        indexes = [
            models.Index(fields=["department_name"]),
            models.Index(fields=["is_active"]),
        ]
        
class User(models.Model):
    user_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )


    role = models.ForeignKey(
        Role,
        on_delete=models.CASCADE,
        related_name="users",
        null=True,
        blank=True,
    )

    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name="users",
        null=True,
        blank=True,
    )
    
    department_access = models.ManyToManyField(
        Department,
        related_name="accessible_users",
        blank=True
    )

    
    organization = models.ForeignKey(
        "Organization",
        to_field="organization_id",
        db_column="organization_id",
        on_delete=models.CASCADE,
        related_name="users"
    )

    employee_name = models.CharField(
        max_length=100
    )
 
  
    email = models.EmailField()

    mobile = models.CharField(
        max_length=15
    )
    address = models.TextField(
        null=True,
        blank=True
    )

    password = models.CharField(
        max_length=255
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )
    
    @property
    def is_authenticated(self):

        return True
    
    def save(self, *args, **kwargs):

        if not self.user_id:

            last_user = User.objects.order_by(
                "-user_id"
            ).first()

            if last_user:

                last_number = int(
                    last_user.user_id.replace(
                        "USR",
                        ""
                    )
                )

                self.user_id = (
                    f"USR{last_number + 1:03d}"
                )

            else:

                self.user_id = "USR001"

        super().save(*args, **kwargs)
  

    class Meta:
        db_table = "users"
        
        unique_together = (
        "organization",
        "email"
        )


        indexes = [
            models.Index(fields=["email"]),
            models.Index(fields=["mobile"]),
            models.Index(fields=["employee_name"]),
            models.Index(fields=["role"]),
            models.Index(fields=["department"]),
            models.Index(fields=["is_active"]),       
        ]
        
class Vendor(models.Model):
    
    CATEGORY_CHOICES = (
    ("Cloud Infrastructure", "Cloud Infrastructure"),
    ("Software", "Software"),
    ("CRM", "CRM"),
    ("Design Tool", "Design Tool"),
    ("Travel", "Travel"),
    ("Office Supplies", "Office Supplies"),
    ("Marketing", "Marketing"),
    ("Facilities", "Facilities"),
    ("Training", "Training"),
    ("Other", "Other"),
    )
    
    vendor_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )
    
    organization = models.ForeignKey(
        "Organization",
        to_field="organization_id",
        db_column="organization_id",
        on_delete=models.CASCADE,
        related_name="vendors", 
    )

    vendor_name = models.CharField(
        max_length=150
    )
    
    category = models.CharField(
    max_length=50,
    choices=CATEGORY_CHOICES
    )

    contact_person = models.CharField(
        max_length=100
    )

    email = models.EmailField()

    mobile = models.CharField(
        max_length=15
    )

    address = models.TextField()

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )
    
    def save(self, *args, **kwargs):

            if not self.vendor_id:

                last_vendor = Vendor.objects.order_by(
                    "-vendor_id"
                ).first()

                if last_vendor:

                    last_number = int(
                        last_vendor.vendor_id.replace(
                            "VEN",
                            ""
                        )
                    )

                    self.vendor_id = (
                        f"VEN{last_number + 1:03d}"
                    )

                else:

                    self.vendor_id = "VEN001"

            super().save(*args, **kwargs)

    class Meta:
        db_table = "vendors"
        
        
        indexes = [
        models.Index(fields=["vendor_name"]),
        models.Index(fields=["contact_person"]),
        models.Index(fields=["email"]),
        models.Index(fields=["mobile"]),
        models.Index(fields=["is_active"]),
    ]


class Expense(models.Model):

    PAYMENT_METHODS = (
        ("Cash", "Cash"),
        ("UPI", "UPI"),
        ("Card", "Card"),
        ("Bank", "Bank"),
    )

    EXPENSE_STATUS = (
        ("Pending", "Pending"),
        ("Approved", "Approved"),
        ("Rejected", "Rejected"),
    )

    expense_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )

    expense_number = models.CharField(
        max_length=50,
        unique=True
    )

    organization = models.ForeignKey(
        "Organization",
        to_field="organization_id",
        db_column="organization_id",
        on_delete=models.CASCADE,
        related_name="expenses"
    )

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="expenses"
    )

    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name="expenses"
    )

    vendor = models.ForeignKey(
        Vendor,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="expenses"
    )

    expense_title = models.CharField(
        max_length=255
    )

    description = models.TextField()

    expense_type = models.CharField(
        max_length=50
    )

    payment_method = models.CharField(
        max_length=20,
        choices=PAYMENT_METHODS
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    expense_date = models.DateField()

    attachment = models.FileField(
        upload_to="expenses/",
        null=True,
        blank=True
    )

    remarks = models.TextField(
        null=True,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=EXPENSE_STATUS,
        default="Pending"
    )
    
    is_escalated = models.BooleanField(
             default=False
    )

    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="created_expenses"
    )

    updated_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="updated_expenses"
    )

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def save(self, *args, **kwargs):

        if not self.expense_id:

            last_expense = Expense.objects.order_by(
                "-expense_id"
            ).first()

            if last_expense and last_expense.expense_id:

                last_number = int(
                    last_expense.expense_id.replace(
                        "EXP",
                        ""
                    )
                )

                self.expense_id = (
                    f"EXP{last_number + 1:03d}"
                )

            else:

                self.expense_id = "EXP001"

        if not self.expense_number:

            last_expense = Expense.objects.order_by(
                "-expense_number"
            ).first()

            if (
                last_expense
                and last_expense.expense_number
            ):

                last_number = int(
                    last_expense.expense_number.replace(
                        "EXP",
                        ""
                    )
                )

                self.expense_number = (
                    f"EXP{last_number + 1:04d}"
                )

            else:

                self.expense_number = "EXP0001"

        super().save(*args, **kwargs)

    class Meta:

        db_table = "expenses"

        indexes = [

            models.Index(
                fields=["organization"]
            ),

            models.Index(
                fields=["department"]
            ),

            models.Index(
                fields=["vendor"]
            ),

            models.Index(
                fields=["status"]
            ),

            models.Index(
                fields=["expense_date"]
            ),

            models.Index(
                fields=["expense_number"]
            ),

            models.Index(
                fields=["created_by"]
            ),
        ]

    def __str__(self):

        return (
            f"{self.expense_number} - "
            f"{self.expense_title}"
        )
    


class Claim(models.Model):

    CLAIM_STATUS = (
        ("Pending", "Pending"),
        ("Approved", "Approved"),
        ("Rejected", "Rejected"),
    )


    APPROVAL_STAGES = (

    ("Manager Pending","Manager Pending"),

    ("Admin Pending","Admin Pending"),

    ("Super Admin Pending","Super Admin Pending"),

    ("Completed","Completed"),

    ("Rejected","Rejected"),)


    claim_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )

    claim_number = models.CharField(
        max_length=50,
        unique=True
    )

    organization = models.ForeignKey(
        "Organization",
        to_field="organization_id",
        db_column="organization_id",
        on_delete=models.CASCADE,
        related_name="claims"
    )

    expense = models.ForeignKey(
        Expense,
        on_delete=models.CASCADE,
        related_name="claims"
    )

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="claims"
    )

    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name="claims"
    )

    claim_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    claim_date = models.DateField(
        default=timezone.now
    )

    claim_reason = models.TextField()

    description = models.TextField(
        null=True,
        blank=True
    )

    approval_stage = models.CharField(
    max_length=30,
    choices=APPROVAL_STAGES,
    default="Manager Pending")

    status = models.CharField(
        max_length=20,
        choices=CLAIM_STATUS,
        default="Pending"
    )

    remarks = models.TextField(
        null=True,
        blank=True
    )

    # ----------------------------
    # Manager Approval
    # ----------------------------

    manager_approved_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="manager_approved_claims"
    )

    manager_approved_at = models.DateTimeField(
        null=True,
        blank=True
    )

    # ----------------------------
    # Admin Approval
    # ----------------------------

    admin_approved_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="admin_approved_claims"
    )

    admin_approved_at = models.DateTimeField(
        null=True,
        blank=True
    )

    # ----------------------------
    # Finance Approval
    # ----------------------------

    super_admin_approved_by = models.ForeignKey(
    User,
    on_delete=models.SET_NULL,
    null=True,
    blank=True,
    related_name="super_admin_approved_claims"
)

    super_admin_approved_at = models.DateTimeField(
    null=True,
    blank=True)



    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="created_claims"
    )

    updated_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="updated_claims"
    )

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def save(self, *args, **kwargs):

        if not self.claim_id:

            last_claim = Claim.objects.order_by(
                "-claim_id"
            ).first()

            if last_claim:

                last_number = int(
                    last_claim.claim_id.replace(
                        "CLM",
                        ""
                    )
                )

                self.claim_id = (
                    f"CLM{last_number + 1:05d}"
                )

            else:

                self.claim_id = "CLM00001"

        if not self.claim_number:

            self.claim_number = (
                f"CLM-{self.claim_id[3:]}"
            )

        super().save(*args, **kwargs)
        
        
    # ---------------------------------------
# Approval Flow Helper
# ---------------------------------------

    @staticmethod
    def get_approval_details(role_name):

        if role_name == "Employee":

            return {
                "status": "Pending",
                "approval_stage": "Manager Pending"
            }

        elif role_name == "Manager":

            return {
                "status": "Pending",
                "approval_stage": "Admin Pending"
            }

        elif role_name == "Admin":

            return {
                "status": "Pending",
                "approval_stage": "Super Admin Pending"
            }

        elif role_name == "Super Admin":

            return {
                "status": "Approved",
                "approval_stage": "Completed"
            }

        return {
            "status": "Pending",
            "approval_stage": "Pending"
        }

    class Meta:

            db_table = "claims"

            indexes = [

                models.Index(fields=["organization"]),

                models.Index(fields=["expense"]),

                models.Index(fields=["department"]),

                models.Index(fields=["status"]),

                models.Index(fields=["approval_stage"]),

                models.Index(fields=["user"]),

                models.Index(fields=["manager_approved_by"]),

                models.Index(fields=["admin_approved_by"]),

                models.Index(fields=["super_admin_approved_by"]),


                models.Index(fields=["claim_date"]),
            ]

    def __str__(self):

            return (
                f"{self.claim_number} - "
                f"{self.expense.expense_title}"
            )
            


class Organization(models.Model):

    INDUSTRY_CHOICES = (
        ("Technology", "Technology"),
        ("Finance and Banking", "Finance and Banking"),
        ("Healthcare", "Healthcare"),
        ("Other Service", "Other Service"),
    )

    COMPANY_SIZE_CHOICES = (
        ("1-10", "1-10"),
        ("11-50", "11-50"),
        ("51-200", "51-200"),
        ("200+", "200+"),
    )

    CURRENCY_CHOICES = (
        ("USD", "USD"),
        ("EUR", "EUR"),
        ("GBP", "GBP"),
        ("INR", "INR"),
    )

    FISCAL_YEAR_CHOICES = (
        ("January", "January"),
        ("April", "April"),
        ("October", "October"),
    )

    organization_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )
    organization_name = models.CharField(
        max_length=255
    )

    email = models.EmailField(
        unique=True
    )

    mobile = models.CharField(
        max_length=15
    )

    password = models.CharField(
        max_length=255
    )

    industry_type = models.CharField(
        max_length=50,
        choices=INDUSTRY_CHOICES
    )

    company_size = models.CharField(
        max_length=20,
        choices=COMPANY_SIZE_CHOICES
    )

    primary_reporting_currency = models.CharField(
        max_length=10,
        choices=CURRENCY_CHOICES
    )

    fiscal_year_starts = models.CharField(
        max_length=20,
        choices=FISCAL_YEAR_CHOICES
    )

    address = models.TextField()
    
    country = models.CharField(
        max_length=100
    )

    state = models.CharField(
        max_length=100
    )
    
    city = models.CharField(
    max_length=100,
    null=True,
    blank=True
    )
    
    pincode = models.CharField(
        max_length=10
    )

    owner_name = models.CharField(
        max_length=255
    )

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def save(self, *args, **kwargs):

        if not self.organization_id:

            last_org = Organization.objects.order_by(
                "-organization_id"
            ).first()

            if last_org:

                last_number = int(
                    last_org.organization_id.replace(
                        "ORG",
                        ""
                    )
                )

                self.organization_id = (
                    f"ORG{last_number + 1:03d}"
                )

            else:

                self.organization_id = "ORG001"

        super().save(*args, **kwargs)

    class Meta:

        db_table = "organization"

        indexes = [

        models.Index(fields=["organization_name"]),

        models.Index(fields=["email"]),

        models.Index(fields=["is_active"]),

        models.Index(fields=["created_at"])
    ]
        
    
