from flask import Flask, request, jsonify, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import jwt_required, get_jwt_identity, create_access_token

api = Blueprint('api', __name__)
CORS(api)


@api.route("/signup", methods=["POST"])
def handle_signup():
    body = request.json
    email = body.get("email", None)
    password = body.get("password", None)
    name = body.get("name", None)
    last_name = body.get("last_name", None)

    if not email or not password or not name or not last_name:
        return jsonify({"msg": "Faltan campos obligatorios"}), 400

    user_exists = db.session.execute(db.select(User).filter_by(email=email)).scalar_one_or_none()
    if user_exists:
        return jsonify({"msg": "El correo ya está registrado"}), 400

    new_user = User(
        email=email, 
        password=password, 
        name=name, 
        last_name=last_name, 
        is_active=True
    )
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "Usuario creado con éxito"}), 201

@api.route("/token", methods=["POST"])
def create_token():
   
    email = request.json.get("email", None)
    password = request.json.get("password", None)

    user = db.session.execute(db.select(User).filter_by(email=email, password=password)).scalar_one_or_none()
    if user is None:
        return jsonify({"msg": "Correo o contraseña incorrectos"}), 401
    
  
    access_token = create_access_token(identity=str(user.id))
    return jsonify({ "token": access_token, "user_id": user.id })


@api.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    current_user_id = get_jwt_identity()
    user = db.session.get(User, current_user_id)
    
    if not user:
        return jsonify({"msg": "Usuario no encontrado"}), 404
        
    return jsonify(user.serialize()), 200