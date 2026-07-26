from rest_framework_simplejwt.authentication import JWTAuthentication
from myapp.models import User


class CustomJWTAuthentication(
    JWTAuthentication
):

    def get_user(self, validated_token):

        user_id = validated_token.get(
            "user_id"
        )

        try:

            return User.objects.get(
                user_id=user_id,
                is_active=True
            )

        except User.DoesNotExist:

            return None