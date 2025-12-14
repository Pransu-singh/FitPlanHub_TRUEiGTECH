from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity, get_jwt
from functools import wraps
from flask import jsonify

def trainer_only(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        uid = get_jwt_identity()
        claims = get_jwt()
        # Normalize comparison to uppercase to match stored roles
        if not uid or str(claims.get("role", "")).upper() != "TRAINER":
            return jsonify({"msg": "Trainer only access"}), 403
        return fn(*args, **kwargs)
    return wrapper
