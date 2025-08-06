from flask import Blueprint, request, jsonify, session
from werkzeug.security import generate_password_hash, check_password_hash
from src.models.user import User, db
import uuid
from datetime import datetime

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/auth/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        # Validation
        if not data.get('email') or not data.get('password') or not data.get('name'):
            return jsonify({'message': 'Tous les champs sont requis'}), 400
        
        # Check if user already exists
        existing_user = User.query.filter_by(email=data['email']).first()
        if existing_user:
            return jsonify({'message': 'Un utilisateur avec cet email existe déjà'}), 400
        
        # Create new user
        user = User(
            id=str(uuid.uuid4()),
            name=data['name'],
            email=data['email'],
            password_hash=generate_password_hash(data['password']),
            role=data.get('userType', 'student'),
            coins=100,  # Welcome coins
            created_at=datetime.utcnow(),
            is_active=True
        )
        
        db.session.add(user)
        db.session.commit()
        
        # Create session
        session['user_id'] = user.id
        
        return jsonify({
            'message': 'Inscription réussie',
            'user': {
                'id': user.id,
                'name': user.name,
                'email': user.email,
                'role': user.role,
                'coins': user.coins
            }
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': f'Erreur lors de l\'inscription: {str(e)}'}), 500

@auth_bp.route('/auth/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        
        if not data.get('email') or not data.get('password'):
            return jsonify({'message': 'Email et mot de passe requis'}), 400
        
        # Find user
        user = User.query.filter_by(email=data['email']).first()
        
        if not user or not check_password_hash(user.password_hash, data['password']):
            return jsonify({'message': 'Email ou mot de passe incorrect'}), 401
        
        if not user.is_active:
            return jsonify({'message': 'Compte désactivé'}), 401
        
        # Create session
        session['user_id'] = user.id
        
        return jsonify({
            'message': 'Connexion réussie',
            'user': {
                'id': user.id,
                'name': user.name,
                'email': user.email,
                'role': user.role,
                'coins': user.coins
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'Erreur lors de la connexion: {str(e)}'}), 500

@auth_bp.route('/auth/logout', methods=['POST'])
def logout():
    session.pop('user_id', None)
    return jsonify({'message': 'Déconnexion réussie'}), 200

@auth_bp.route('/auth/me', methods=['GET'])
def get_current_user():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({'message': 'Non authentifié'}), 401
    
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'Utilisateur non trouvé'}), 404
    
    return jsonify({
        'user': {
            'id': user.id,
            'name': user.name,
            'email': user.email,
            'role': user.role,
            'coins': user.coins
        }
    }), 200

@auth_bp.route('/auth/update-coins', methods=['POST'])
def update_coins():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({'message': 'Non authentifié'}), 401
    
    data = request.get_json()
    amount = data.get('amount', 0)
    
    user = User.query.get(user_id)
    if not user:
        return jsonify({'message': 'Utilisateur non trouvé'}), 404
    
    user.coins = max(0, user.coins + amount)  # Prevent negative coins
    db.session.commit()
    
    return jsonify({
        'message': 'Coins mis à jour',
        'coins': user.coins
    }), 200

