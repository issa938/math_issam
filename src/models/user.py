from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.String(36), primary_key=True)  # UUID
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=True)  # Nullable for anonymous users
    password_hash = db.Column(db.String(255), nullable=True)
    role = db.Column(db.String(20), nullable=False, default='student')  # student, teacher, parent, admin
    coins = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    is_active = db.Column(db.Boolean, default=True)
    provider = db.Column(db.String(20), default='email')  # email, google, anonymous
    
    # Additional fields for different roles
    phone = db.Column(db.String(20))
    address = db.Column(db.Text)
    birth_date = db.Column(db.Date)
    
    # Teacher specific
    is_verified_teacher = db.Column(db.Boolean, default=False)
    specialization = db.Column(db.String(100))
    
    # Parent specific
    children_ids = db.Column(db.Text)  # JSON string of child user IDs
    
    def __repr__(self):
        return f'<User {self.name}>'

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'role': self.role,
            'coins': self.coins,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'is_active': self.is_active,
            'provider': self.provider,
            'is_verified_teacher': self.is_verified_teacher if self.role == 'teacher' else None
        }
